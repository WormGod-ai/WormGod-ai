import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Smartphone, Monitor, Tablet, RotateCcw, Maximize2,
  Share2, Check, Copy, Loader2, Globe, ExternalLink
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const responsiveSizes = [
  { id: '375', label: '375px', icon: Smartphone, width: 375 },
  { id: '768', label: '768px', icon: Tablet, width: 768 },
  { id: '1280', label: '1280px', icon: Monitor, width: 1280 },
];

const projectName = 'E-commerce Dashboard';

export default function Preview() {
  const { id } = useParams<{ id: string }>();
  const [responsive, setResponsive] = useState<number>(1280);
  const [shareLink, setShareLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [buildStatus] = useState<'building' | 'success' | 'failed'>('success');

  const handleShare = () => {
    const link = `${window.location.origin}/preview/${id}?token=${Math.random().toString(36).slice(2, 10)}`;
    setShareLink(link);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (shareLink) {
      try {
        await navigator.clipboard.writeText(shareLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // fallback
      }
    }
  };

  const handleFullscreen = () => {
    setFullscreen(!fullscreen);
  };

  return (
    <div className="h-full flex flex-col bg-slate-950">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <Link
            to={`/projects/${id}/editor`}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l'éditeur
          </Link>
          <span className="text-slate-600">|</span>
          <h1 className="text-sm font-semibold text-slate-200">{projectName}</h1>
        </div>
        <div className="flex items-center gap-3">
          {buildStatus === 'building' && (
            <Badge variant="warning">
              <Loader2 className="h-3 w-3 animate-spin mr-1" />
              Build en cours
            </Badge>
          )}
          {buildStatus === 'success' && (
            <Badge variant="success">Build réussi</Badge>
          )}
          {buildStatus === 'failed' && (
            <Badge variant="error">Build échoué</Badge>
          )}
          <Button variant="secondary" size="sm" icon={Share2} onClick={handleShare}>
            Partager l'aperçu
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 px-6 py-2 border-b border-slate-800 bg-slate-900/30">
        {/* URL Bar */}
        <div className="flex-1 flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-1.5 border border-slate-700">
          <Globe className="h-3.5 w-3.5 text-slate-500" />
          <span className="text-xs text-slate-400 truncate">https://wormgod.ai/preview/{id}/</span>
          <Badge variant="info" className="ml-auto">Aperçu</Badge>
        </div>

        {/* Responsive Toggles */}
        <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">
          {responsiveSizes.map((size) => (
            <button
              key={size.id}
              onClick={() => setResponsive(size.width)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors ${
                responsive === size.width ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <size.icon className="h-3.5 w-3.5" />
              {size.label}
            </button>
          ))}
        </div>

        <button
          onClick={handleFullscreen}
          className={`p-1.5 rounded-lg transition-colors ${
            fullscreen ? 'bg-violet-600/20 text-violet-400' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Preview Area */}
      <div className={`flex-1 flex items-center justify-center p-6 ${fullscreen ? 'p-0' : ''}`}>
        <div
          className={`bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition-all duration-300 ${
            fullscreen ? 'w-full h-full rounded-none border-0' : ''
          }`}
          style={{ width: fullscreen ? '100%' : `${responsive}px`, height: fullscreen ? '100%' : 'calc(100% - 2rem)' }}
        >
          {/* Iframe Placeholder */}
          <div className="w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950">
            <Globe className="h-16 w-16 text-slate-700 mb-4" />
            <p className="text-slate-500 text-sm font-medium mb-1">Aperçu en direct</p>
            <p className="text-slate-600 text-xs">Le rendu de votre projet s'affiche ici</p>
            <div className="mt-6 flex items-center gap-2 text-xs text-slate-600">
              <ExternalLink className="h-3 w-3" />
              {responsive}px × 100%
            </div>
          </div>
        </div>
      </div>

      {/* Share Link Popup */}
      {shareLink && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-4 max-w-sm animate-[slideIn_0.2s_ease-out]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-200">Lien de partage</span>
            <button onClick={() => setShareLink(null)} className="text-slate-500 hover:text-slate-300">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 bg-slate-800 rounded-lg px-3 py-2 border border-slate-700 text-xs text-slate-300 mb-3">
            <span className="flex-1 truncate">{shareLink}</span>
            <button onClick={handleCopy} className="text-slate-400 hover:text-slate-200 flex-shrink-0">
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-[11px] text-slate-600">Ce lien expire dans 24 heures</p>
        </div>
      )}
    </div>
  );
}

function X({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
