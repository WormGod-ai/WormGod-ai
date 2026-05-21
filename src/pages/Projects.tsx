import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Grid3X3, List, SlidersHorizontal, Plus, X,
  FolderKanban, Users, Clock, Calendar, MoreHorizontal,
  Eye, Settings, Share2, Copy, Archive, Trash2, Check,
  Layout, Globe, Smartphone, Palette, Box, FileCode
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import type { Project } from '../types';

type FilterTab = 'tous' | 'personnels' | 'partages' | 'archives';
type SortMode = 'date' | 'nom' | 'activite';
type ViewMode = 'grid' | 'list';

interface MockProject {
  id: string;
  name: string;
  description: string;
  framework: string;
  status: 'active' | 'archived';
  visibility: 'private' | 'team' | 'public';
  updatedAt: string;
  collaborators: number;
  gradient: string;
  color: string;
}

const mockProjects: MockProject[] = [
  { id: '1', name: 'E-commerce Dashboard', description: 'Dashboard administrateur pour la plateforme e-commerce', framework: 'Next.js', status: 'active', visibility: 'team', updatedAt: 'Il y a 2 heures', collaborators: 3, gradient: 'from-violet-900/40 to-slate-900', color: 'violet' },
  { id: '2', name: 'API Gateway Service', description: 'Service de passerelle API avec authentification', framework: 'FastAPI', status: 'active', visibility: 'private', updatedAt: 'Il y a 5 heures', collaborators: 2, gradient: 'from-emerald-900/40 to-slate-900', color: 'emerald' },
  { id: '3', name: 'Mobile App Landing', description: 'Page d\'atterrissage pour l\'application mobile', framework: 'React', status: 'active', visibility: 'public', updatedAt: 'Hier', collaborators: 4, gradient: 'from-blue-900/40 to-slate-900', color: 'blue' },
  { id: '4', name: 'Admin Panel v2', description: 'Panneau d\'administration nouvelle génération', framework: 'Vue.js', status: 'active', visibility: 'team', updatedAt: 'Il y a 2 jours', collaborators: 2, gradient: 'from-amber-900/40 to-slate-900', color: 'amber' },
  { id: '5', name: 'Documentation Site', description: 'Site de documentation technique', framework: 'Astro', status: 'archived', visibility: 'public', updatedAt: 'Il y a 3 jours', collaborators: 1, gradient: 'from-cyan-900/40 to-slate-900', color: 'cyan' },
  { id: '6', name: 'Analytics Platform', description: 'Plateforme d\'analyse de données temps réel', framework: 'Nuxt', status: 'active', visibility: 'team', updatedAt: 'Il y a 5 jours', collaborators: 3, gradient: 'from-rose-900/40 to-slate-900', color: 'rose' },
  { id: '7', name: 'Blog Engine', description: 'Moteur de blog headless', framework: 'Next.js', status: 'active', visibility: 'public', updatedAt: 'Il y a 1 semaine', collaborators: 2, gradient: 'from-indigo-900/40 to-slate-900', color: 'indigo' },
  { id: '8', name: 'Auth Microservice', description: 'Microservice d\'authentification', framework: 'Go', status: 'archived', visibility: 'private', updatedAt: 'Il y a 2 semaines', collaborators: 1, gradient: 'from-orange-900/40 to-slate-900', color: 'orange' },
];

const frameworks = ['Next.js', 'React', 'Vue.js', 'Nuxt', 'Astro', 'FastAPI', 'Go', 'Svelte', 'Remix', 'Laravel'];

const templates = [
  { id: 'blank', name: 'Vide', icon: Box, description: 'Projet vierge' },
  { id: 'landing', name: 'Landing Page', icon: Globe, description: 'Page d\'atterrissage' },
  { id: 'dashboard', name: 'Dashboard', icon: Layout, description: 'Interface d\'administration' },
  { id: 'mobile', name: 'Mobile', icon: Smartphone, description: 'Application mobile' },
  { id: 'portfolio', name: 'Portfolio', icon: Palette, description: 'Site portfolio' },
];

const contextMenuItems = [
  { label: 'Ouvrir', icon: Eye, action: 'open' },
  { label: 'Paramètres', icon: Settings, action: 'settings' },
  { label: 'Partager', icon: Share2, action: 'share' },
  { label: 'Dupliquer', icon: Copy, action: 'duplicate' },
  { label: 'Archiver', icon: Archive, action: 'archive' },
  { label: 'Supprimer', icon: Trash2, action: 'delete', danger: true },
];

export default function Projects() {
  const [filter, setFilter] = useState<FilterTab>('tous');
  const [sort, setSort] = useState<SortMode>('date');
  const [view, setView] = useState<ViewMode>('grid');
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showContextMenu, setShowContextMenu] = useState<string | null>(null);
  const [newProject, setNewProject] = useState({ name: '', description: '', framework: 'Next.js', template: 'blank' });
  const [projects, setProjects] = useState<MockProject[]>(() => {
    const stored = localStorage.getItem('wormgod_projects');
    return stored ? JSON.parse(stored) : mockProjects;
  });

  const filteredProjects = projects
    .filter((p) => {
      if (filter === 'archives') return p.status === 'archived';
      if (filter === 'personnels') return p.visibility === 'private';
      if (filter === 'partages') return p.visibility !== 'private' && p.status === 'active';
      return true;
    })
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'nom') return a.name.localeCompare(b.name);
      return 0;
    });

  const handleCreateProject = () => {
    const gradients = [
      'from-violet-900/40 to-slate-900', 'from-emerald-900/40 to-slate-900',
      'from-blue-900/40 to-slate-900', 'from-amber-900/40 to-slate-900',
      'from-cyan-900/40 to-slate-900', 'from-rose-900/40 to-slate-900',
      'from-indigo-900/40 to-slate-900', 'from-orange-900/40 to-slate-900',
    ];
    const colors = ['violet', 'emerald', 'blue', 'amber', 'cyan', 'rose', 'indigo', 'orange'];
    const idx = projects.length % gradients.length;
    const project: MockProject = {
      id: 'p-' + Date.now(),
      name: newProject.name,
      description: newProject.description || 'Nouveau projet',
      framework: newProject.framework,
      status: 'active',
      visibility: 'private',
      updatedAt: "À l'instant",
      collaborators: 1,
      gradient: gradients[idx],
      color: colors[idx],
    };
    const updated = [project, ...projects];
    setProjects(updated);
    localStorage.setItem('wormgod_projects', JSON.stringify(updated));
    setShowCreateModal(false);
    setNewProject({ name: '', description: '', framework: 'Next.js', template: 'blank' });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Projets</h1>
          <p className="text-sm text-slate-500 mt-1">{mockProjects.length} projets au total</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setShowCreateModal(true)}>
          Nouveau projet
        </Button>
      </div>

      {/* Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg pl-10 pr-4 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            {(['tous', 'personnels', 'partages', 'archives'] as FilterTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors capitalize ${
                  filter === tab ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'tous' ? 'Tous' : tab === 'personnels' ? 'Personnels' : tab === 'partages' ? 'Partagés' : 'Archivés'}
              </button>
            ))}
          </div>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              className="appearance-none bg-slate-800 text-slate-300 text-sm rounded-lg pl-3 pr-8 py-2 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
            >
              <option value="date">Date</option>
              <option value="nom">Nom</option>
              <option value="activite">Activité</option>
            </select>
            <SlidersHorizontal className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-500 pointer-events-none" />
          </div>
          <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">
            <button
              onClick={() => setView('grid')}
              className={`p-1.5 rounded-md transition-colors ${view === 'grid' ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-slate-700 text-slate-200' : 'text-slate-500 hover:text-slate-300'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Grid / List */}
      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredProjects.map((project) => (
            <ProjectListItem key={project.id} project={project} />
          ))}
        </div>
      )}

      {filteredProjects.length === 0 && (
        <div className="text-center py-16">
          <FolderKanban className="h-12 w-12 text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500">Aucun projet trouvé</p>
          {search && (
            <p className="text-sm text-slate-600 mt-1">Essayez de modifier votre recherche</p>
          )}
        </div>
      )}

      {/* Create Project Modal */}
      <Modal open={showCreateModal} onClose={() => setShowCreateModal(false)} title="Nouveau projet" size="lg">
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Nom du projet"
              placeholder="Mon super projet"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              icon={FileCode}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">Framework</label>
              <select
                value={newProject.framework}
                onChange={(e) => setNewProject({ ...newProject, framework: e.target.value })}
                className="w-full bg-slate-800 text-slate-100 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 cursor-pointer"
              >
                {frameworks.map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-slate-300">Description</label>
            <textarea
              placeholder="Description du projet..."
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              rows={3}
              className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-300 mb-3 block">Template de démarrage</label>
            <div className="grid grid-cols-5 gap-3">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setNewProject({ ...newProject, template: t.id })}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                    newProject.template === t.id
                      ? 'border-violet-500 bg-violet-500/10'
                      : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                  }`}
                >
                  <t.icon className={`h-6 w-6 ${newProject.template === t.id ? 'text-violet-400' : 'text-slate-500'}`} />
                  <span className={`text-xs font-medium ${newProject.template === t.id ? 'text-violet-300' : 'text-slate-400'}`}>{t.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-800">
          <Button variant="secondary" onClick={() => setShowCreateModal(false)}>Annuler</Button>
          <Button variant="primary" icon={Check} onClick={handleCreateProject} disabled={!newProject.name}>Créer le projet</Button>
        </div>
      </Modal>
    </div>
  );
}

function ProjectCard({ project }: { project: MockProject }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Card className="relative group p-0 overflow-hidden">
      <div className={`h-28 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
        <div className="w-12 h-12 rounded-xl bg-slate-900/60 flex items-center justify-center backdrop-blur-sm">
          <FolderKanban className={`h-6 w-6 text-${project.color}-400`} />
        </div>
        <button
          onClick={(e) => { e.preventDefault(); setMenuOpen(!menuOpen); }}
          className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-900/60 opacity-0 group-hover:opacity-100 hover:bg-slate-800/80 transition-all"
        >
          <MoreHorizontal className="h-4 w-4 text-slate-400" />
        </button>
        {menuOpen && (
          <div className="absolute top-10 right-2 z-50 min-w-[160px] bg-slate-800 border border-slate-700 rounded-xl shadow-lg py-1">
            {contextMenuItems.map((item) => (
              <button
                key={item.action}
                onClick={() => setMenuOpen(false)}
                className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                  item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-slate-200 hover:bg-slate-700'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="p-4">
        <Link to={`/projects/${project.id}/editor`} className="block">
          <h3 className="text-sm font-semibold text-slate-200 hover:text-violet-400 transition-colors mb-1">{project.name}</h3>
        </Link>
        <p className="text-xs text-slate-500 line-clamp-2 mb-3">{project.description}</p>
        <div className="flex items-center justify-between">
          <Badge variant={project.status === 'active' ? 'success' : 'default'}>
            {project.status === 'active' ? 'Actif' : 'Archivé'}
          </Badge>
          <span className="text-[11px] text-slate-600">{project.framework}</span>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3" /> {project.collaborators}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {project.updatedAt}
          </span>
        </div>
      </div>
    </Card>
  );
}

function ProjectListItem({ project }: { project: MockProject }) {
  return (
    <Link to={`/projects/${project.id}/editor`} className="block">
      <div className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-700 transition-all group">
        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center flex-shrink-0`}>
          <FolderKanban className="h-5 w-5 text-slate-300" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-slate-200 group-hover:text-violet-400 transition-colors">{project.name}</h3>
          <p className="text-xs text-slate-500 truncate">{project.description}</p>
        </div>
        <Badge variant={project.status === 'active' ? 'success' : 'default'}>
          {project.status === 'active' ? 'Actif' : 'Archivé'}
        </Badge>
        <span className="text-xs text-slate-600">{project.framework}</span>
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Users className="h-3 w-3" /> {project.collaborators}
        </div>
        <span className="text-xs text-slate-500">{project.updatedAt}</span>
      </div>
    </Link>
  );
}
