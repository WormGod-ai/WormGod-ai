import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight, ChevronDown, File, Folder, FolderOpen,
  MoreHorizontal, Terminal as TerminalIcon, Bug, Play,
  Save, Rocket, Share2, Settings, X, Send, Bot,
  User, AlertCircle, CheckCircle, Clock,
  Plus, Search, GitBranch, Menu,
  PanelLeftClose, PanelRightClose,
  Code, Type, Indent, WrapText,
  FileCode, FileText, FileJson, FileType,
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import type { AIMessage } from '../../types';

// ─── Mock Data ────────────────────────────────────────────────────────

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  icon?: React.ElementType;
  diff?: 'added' | 'modified' | 'deleted';
}

const fileTree: FileNode[] = [
  {
    name: 'src', type: 'folder', children: [
      {
        name: 'app', type: 'folder', children: [
          { name: 'layout.tsx', type: 'file', icon: FileCode, diff: 'modified' },
          { name: 'page.tsx', type: 'file', icon: FileCode },
          { name: 'globals.css', type: 'file', icon: FileText },
        ],
      },
      {
        name: 'components', type: 'folder', children: [
          { name: 'Header.tsx', type: 'file', icon: FileCode, diff: 'added' },
          { name: 'Footer.tsx', type: 'file', icon: FileCode },
          { name: 'Sidebar.tsx', type: 'file', icon: FileCode },
        ],
      },
      {
        name: 'lib', type: 'folder', children: [
          { name: 'utils.ts', type: 'file', icon: FileCode },
          { name: 'api.ts', type: 'file', icon: FileCode },
          { name: 'constants.ts', type: 'file', icon: FileCode },
        ],
      },
      { name: 'types', type: 'folder', children: [
        { name: 'index.ts', type: 'file', icon: FileCode, diff: 'deleted' },
      ]},
    ],
  },
  {
    name: 'public', type: 'folder', children: [
      { name: 'favicon.ico', type: 'file', icon: File },
      { name: 'og-image.png', type: 'file', icon: File },
    ],
  },
  { name: 'package.json', type: 'file', icon: FileJson },
  { name: 'tsconfig.json', type: 'file', icon: FileJson },
  { name: 'tailwind.config.ts', type: 'file', icon: FileCode },
  { name: '.env.local', type: 'file', icon: File },
];

interface OpenTab {
  id: string;
  name: string;
  icon: React.ElementType;
  modified?: boolean;
}

const openTabs: OpenTab[] = [
  { id: '1', name: 'layout.tsx', icon: FileCode },
  { id: '2', name: 'page.tsx', icon: FileCode, modified: true },
  { id: '3', name: 'Header.tsx', icon: FileCode },
];

const chatMessages: AIMessage[] = [
  { id: '1', role: 'assistant', content: 'Bonjour ! Je suis WormMind, votre assistant IA. Comment puis-je vous aider à coder aujourd\'hui ?', timestamp: new Date().toISOString() },
  { id: '2', role: 'user', content: 'Peux-tu m\'aider à optimiser le composant Header ?', timestamp: new Date().toISOString() },
  { id: '3', role: 'assistant', content: 'Bien sûr ! Je vois que le composant Header.tsx utilise des styles en ligne. Je suggère de les remplacer par des classes Tailwind. Voulez-vous que je génère le code refactorisé ?', timestamp: new Date().toISOString() },
];

const terminalOutput = [
  { type: 'info', text: '$ npm run dev' },
  { type: 'info', text: '> wormgod-app@0.1.0 dev' },
  { type: 'info', text: '> next dev' },
  { type: 'success', text: '✓ Compiled successfully in 2.3s' },
  { type: 'info', text: '   ▲ Next.js 14.2.3' },
  { type: 'info', text: '   - Local: http://localhost:3000' },
  { type: 'info', text: '   - Network: http://192.168.1.42:3000' },
  { type: 'warn', text: '⚠ You have 3 warnings in layout.tsx' },
];

const terminalProblems = [
  { type: 'error', text: 'app/layout.tsx:12:5 - Type "string" is not assignable to type "number"' },
  { type: 'warn', text: 'app/page.tsx:8:3 - Unused variable: "result"' },
  { type: 'info', text: 'components/Header.tsx:4:1 - File is not part of the project' },
];

// ─── Helpers ──────────────────────────────────────────────────────────

const diffIcon = {
  added: { icon: Plus, color: 'text-emerald-400' },
  modified: { icon: AlertCircle, color: 'text-amber-400' },
  deleted: { icon: X, color: 'text-red-400' },
};

const terminalTypeStyles: Record<string, string> = {
  info: 'text-slate-300',
  success: 'text-emerald-400',
  warn: 'text-amber-400',
  error: 'text-red-400',
};

// ─── Editor Component ─────────────────────────────────────────────────

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const [projectName, setProjectName] = useState('E-commerce Dashboard');
  const [editingName, setEditingName] = useState(false);
  const [showFileMenu, setShowFileMenu] = useState<string | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['src', 'src/app', 'src/components', 'src/lib']));
  const [activeTab, setActiveTab] = useState('2');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<AIMessage[]>(chatMessages);
  const [terminalTab, setTerminalTab] = useState<'terminal' | 'problems' | 'output'>('terminal');
  const [cursorLine, setCursorLine] = useState(12);
  const [cursorCol, setCursorCol] = useState(5);

  const toggleFolder = (path: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: chatInput,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setChatInput('');

    setTimeout(() => {
      const reply: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'J\'analyse votre code... Je reviens avec une suggestion dans un instant.',
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, reply]);
    }, 1000);
  };

  const renderFileTree = (nodes: FileNode[], path = '') => {
    return nodes.map((node) => {
      const currentPath = path ? `${path}/${node.name}` : node.name;
      const isExpanded = expandedFolders.has(currentPath);

      if (node.type === 'folder') {
        return (
          <div key={currentPath}>
            <div
              className="flex items-center gap-1 px-3 py-1 hover:bg-slate-800/50 cursor-pointer text-xs group relative"
              onClick={() => toggleFolder(currentPath)}
              onContextMenu={(e) => { e.preventDefault(); setShowFileMenu(currentPath); }}
            >
              <span className="text-slate-600 w-3.5">
                {isExpanded ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
              </span>
              <span className="text-slate-500 w-4">
                {isExpanded ? <FolderOpen className="h-3.5 w-3.5" /> : <Folder className="h-3.5 w-3.5" />}
              </span>
              <span className="text-slate-300 flex-1 truncate">{node.name}</span>
              <button
                onClick={(e) => { e.stopPropagation(); setShowFileMenu(currentPath); }}
                className="p-0.5 rounded text-slate-600 hover:text-slate-400 opacity-0 group-hover:opacity-100"
              >
                <MoreHorizontal className="h-3 w-3" />
              </button>
            </div>
            {isExpanded && node.children && (
              <div className="ml-2">
                {renderFileTree(node.children, currentPath)}
              </div>
            )}
          </div>
        );
      }

      const DiffIcon = node.diff ? diffIcon[node.diff] : null;
      const FileIcon = node.icon || File;

      return (
        <div
          key={currentPath}
          className="flex items-center gap-1 pl-8 pr-3 py-1 hover:bg-slate-800/50 cursor-pointer text-xs group"
          onContextMenu={(e) => { e.preventDefault(); setShowFileMenu(currentPath); }}
        >
          <FileIcon className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-slate-300 flex-1 truncate">{node.name}</span>
          <div className="flex items-center gap-1">
            {DiffIcon && (
              <DiffIcon.icon className={`h-3 w-3 ${DiffIcon.color}`} />
            )}
            <button
              onClick={(e) => { e.stopPropagation(); setShowFileMenu(currentPath); }}
              className="p-0.5 rounded text-slate-600 hover:text-slate-400 opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="h-3 w-3" />
            </button>
          </div>
        </div>
      );
    });
  };

  // ─── Render ───────────────────────────────────────────────────────────

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-300">
      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800 bg-slate-900/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <Menu className="h-4 w-4 text-slate-500 cursor-pointer hover:text-slate-300" />
          <span className="text-slate-600">|</span>
          <div className="flex items-center gap-2">
            <GitBranch className="h-3.5 w-3.5 text-slate-500" />
            <span className="text-xs text-slate-500">main</span>
          </div>
          <span className="text-slate-600">|</span>
          {editingName ? (
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              onBlur={() => setEditingName(false)}
              onKeyDown={(e) => e.key === 'Enter' && setEditingName(false)}
              className="bg-slate-800 text-slate-100 text-sm px-2 py-0.5 rounded border border-violet-500/50 focus:outline-none w-48"
              autoFocus
            />
          ) : (
            <h1
              className="text-sm font-semibold text-slate-200 cursor-pointer hover:text-violet-400 transition-colors"
              onClick={() => setEditingName(true)}
              title="Cliquer pour renommer"
            >
              {projectName}
            </h1>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" icon={Save}>Enregistrer</Button>
          <Button variant="primary" size="sm" icon={Rocket}>Déployer</Button>
          <Button variant="secondary" size="sm" icon={Share2} />
          <Button variant="ghost" size="sm" icon={Settings} />
          <span className="text-slate-600 mx-1">|</span>
          <Link to={`/projects/${id}/preview`}>
            <Button variant="ghost" size="sm" icon={Play}>Aperçu</Button>
          </Link>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="flex-1 flex overflow-hidden">
        {/* ── Left Sidebar: File Explorer ── */}
        <div className="w-[260px] min-w-[260px] border-r border-slate-800 bg-slate-900/50 flex flex-col">
          <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Explorateur</span>
            <div className="flex items-center gap-1">
              <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <Plus className="h-3.5 w-3.5" />
              </button>
              <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <Search className="h-3.5 w-3.5" />
              </button>
              <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <PanelLeftClose className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto py-1 text-[13px]">
            {renderFileTree(fileTree)}
          </div>
        </div>

        {/* ── Center: Editor Area ── */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tab Bar */}
          <div className="flex items-center border-b border-slate-800 bg-slate-900/30 overflow-x-auto">
            {openTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs border-r border-slate-800 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-slate-800 text-slate-200 border-t-2 border-t-violet-500'
                    : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/50'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.name}
                {tab.modified && <span className="w-2 h-2 rounded-full bg-amber-400" />}
                <X className="h-3 w-3 ml-1 text-slate-600 hover:text-slate-300" />
              </button>
            ))}
          </div>

          {/* Code Area (Monaco Placeholder) */}
          <div className="flex-1 relative bg-slate-950 overflow-hidden">
            {/* Line Numbers */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-slate-950 border-r border-slate-800 select-none">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i}
                  className={`text-right pr-3 text-xs leading-6 ${
                    i + 1 === cursorLine ? 'text-slate-300' : 'text-slate-700'
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Diff markers gutter */}
            <div className="absolute left-0 top-0 bottom-0 w-12 pointer-events-none">
              <div className="absolute left-0 w-[3px] top-[66px] h-6 bg-emerald-500 rounded-r" />
              <div className="absolute left-0 w-[3px] top-[102px] h-6 bg-amber-500 rounded-r" />
              <div className="absolute left-0 w-[3px] top-[138px] h-6 bg-red-500 rounded-r" />
            </div>

            {/* Code Content */}
            <div className="ml-12 p-0 font-mono text-sm leading-6">
              <pre className="text-slate-400">
                <span className="text-violet-400">import</span> {'{'} <span className="text-cyan-400">useState</span> {'}'} <span className="text-violet-400">from</span> <span className="text-emerald-400">'react'</span>{'\n'}
                <span className="text-violet-400">import</span> {'{'} <span className="text-cyan-400">Link</span> {'}'} <span className="text-violet-400">from</span> <span className="text-emerald-400">'next/link'</span>{'\n'}
                <span className="text-violet-400">import</span> {'{'} <span className="text-cyan-400">Menu, X</span> {'}'} <span className="text-violet-400">from</span> <span className="text-emerald-400">'lucide-react'</span>{'\n\n'}
                <span className="text-violet-400">export default function</span> <span className="text-yellow-400">Header</span>() {'{'}{'\n'}
                <span className="text-slate-600">  // TODO: ajouter la navigation mobile</span>{'\n'}
                <span className="text-violet-400">  const</span> [isOpen, setIsOpen] = <span className="text-cyan-400">useState</span>(<span className="text-amber-400">false</span>){'\n\n'}
                <span className="text-violet-400">  return</span> (<span className="text-slate-600">{`{/* Header component */}`}</span>{'\n'}
                {'    '}&lt;<span className="text-red-400">header</span> <span className="text-blue-400">className</span>=<span className="text-emerald-400">"fixed top-0 w-full bg-slate-900 border-b ..."</span>&gt;{'\n'}
                {'      '}&lt;<span className="text-red-400">nav</span> <span className="text-blue-400">className</span>=<span className="text-emerald-400">"container mx-auto px-4 ..."</span>&gt;{'\n'}
                {'        '}&lt;<span className="text-red-400">Link</span> <span className="text-blue-400">href</span>=<span className="text-emerald-400">"/"</span>&gt;{'{'}<span className="text-cyan-400">logo</span>{'}'}&lt;/<span className="text-red-400">Link</span>&gt;{'\n'}
                {'        '}{'{/* navigation items */}'}{'\n'}
                {'      '}&lt;/<span className="text-red-400">nav</span>&gt;{'\n'}
                {'    '}&lt;/<span className="text-red-400">header</span>&gt;{'\n'}
                {'  '}){'\n'}
                {'}'}{'\n'}
              </pre>
            </div>
          </div>
        </div>

        {/* ── Right Panel: Chat ── */}
        <div className="w-[360px] min-w-[360px] border-l border-slate-800 bg-slate-900/50 flex flex-col">
          <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Bot className="h-4 w-4 text-violet-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">WormMind IA</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-600">3 421 tokens</span>
              <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
                <PanelRightClose className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`p-1.5 rounded-lg flex-shrink-0 ${
                  msg.role === 'assistant' ? 'bg-violet-500/10 text-violet-400' : 'bg-slate-800 text-slate-400'
                }`}>
                  {msg.role === 'assistant' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                </div>
                <div className={`flex-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block max-w-[90%] rounded-xl px-3 py-2 text-sm ${
                    msg.role === 'assistant'
                      ? 'bg-slate-800 text-slate-200'
                      : 'bg-violet-600/20 text-slate-200 border border-violet-500/20'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-slate-800">
            <div className="flex items-center gap-2 bg-slate-800 rounded-xl border border-slate-700 px-3 py-2 focus-within:border-violet-500/50 transition-colors">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendChat()}
                placeholder="Demander à l'IA..."
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
              <button
                onClick={handleSendChat}
                disabled={!chatInput.trim()}
                className="p-1 rounded-lg bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <span className="text-[11px] text-slate-600">Entrée pour envoyer</span>
              <span className="text-[11px] text-slate-600">4 579 / 100 000 tokens</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Panel: Terminal ── */}
      <div className="h-48 border-t border-slate-800 bg-slate-900/80 flex flex-col">
        {/* Terminal Tabs */}
        <div className="flex items-center justify-between px-4 border-b border-slate-800">
          <div className="flex items-center">
            {[
              { id: 'terminal' as const, label: 'Terminal', icon: TerminalIcon },
              { id: 'problems' as const, label: 'Problèmes', icon: Bug },
              { id: 'output' as const, label: 'Sortie', icon: Play },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setTerminalTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs border-r border-slate-800 transition-colors ${
                  terminalTab === tab.id
                    ? 'bg-slate-800 text-slate-200 border-t-2 border-t-cyan-500'
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
                {tab.id === 'problems' && terminalProblems.length > 0 && (
                  <span className="px-1 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-medium">
                    {terminalProblems.length}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 px-2">
            <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button className="p-1 rounded hover:bg-slate-800 text-slate-500 hover:text-slate-300">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        <div className="flex-1 overflow-y-auto p-3 font-mono text-xs">
          {terminalTab === 'terminal' && (
            <div className="space-y-1">
              {terminalOutput.map((line, i) => (
                <div key={i} className={terminalTypeStyles[line.type]}>
                  {line.text}
                </div>
              ))}
              <div className="flex items-center gap-1 text-slate-500 mt-1">
                <span className="text-emerald-400">$</span>
                <span className="animate-pulse">_</span>
              </div>
            </div>
          )}

          {terminalTab === 'problems' && (
            <div className="space-y-2">
              {terminalProblems.map((prob, i) => (
                <div key={i} className={`flex items-start gap-2 ${terminalTypeStyles[prob.type]}`}>
                  {prob.type === 'error' ? <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" /> :
                   prob.type === 'warn' ? <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" /> :
                   <Clock className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />}
                  <span>{prob.text}</span>
                </div>
              ))}
              {terminalProblems.length === 0 && (
                <div className="flex items-center gap-2 text-slate-500">
                  <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                  Aucun problème détecté
                </div>
              )}
            </div>
          )}

          {terminalTab === 'output' && (
            <div className="text-slate-500">
              <p>Sortie du build prête.</p>
              <p className="text-emerald-400 mt-1">✓ Build completed in 4.2s</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Status Bar ── */}
      <div className="flex items-center justify-between px-4 py-1 bg-slate-900 border-t border-slate-800 text-[11px] text-slate-500">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <FileCode className="h-3 w-3" />
            Header.tsx
          </span>
          <span>TypeScript React</span>
          <span className="flex items-center gap-1">
            <Indent className="h-3 w-3" />
            Espaces: 2
          </span>
          <span className="flex items-center gap-1">
            <WrapText className="h-3 w-3" />
            UTF-8
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>Ln {cursorLine}, Col {cursorCol}</span>
          <span>Fichier modifié</span>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Prêt
          </div>
        </div>
      </div>
    </div>
  );
}
