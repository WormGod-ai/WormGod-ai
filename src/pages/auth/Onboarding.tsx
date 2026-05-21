import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ChevronLeft, ChevronRight, SkipForward, Check, Monitor, Smartphone, Globe, Code, BookOpen, Lightbulb, Users, FileCode, Rocket, Layers, Shield } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useTheme } from '../../context/ThemeContext';
import type { Language } from '../../types';

interface StepProps {
  form: OnboardingForm;
  setForm: (f: OnboardingForm) => void;
  errors: Record<string, string>;
  setErrors: (e: Record<string, string>) => void;
  goNext: () => void;
  goPrev: () => void;
  skip: () => void;
  currentStep: number;
  totalSteps: number;
}

interface OnboardingForm {
  pseudo: string;
  bio: string;
  avatar: string | null;
  framework: string;
  language: Language;
  projectName: string;
  projectDescription: string;
}

const frameworks = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue.js' },
  { value: 'angular', label: 'Angular' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'next', label: 'Next.js' },
  { value: 'nuxt', label: 'Nuxt.js' },
  { value: 'express', label: 'Express' },
  { value: 'django', label: 'Django' },
  { value: 'laravel', label: 'Laravel' },
  { value: 'spring', label: 'Spring Boot' },
];

const languages: { value: Language; label: string; flag: string }[] = [
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
  { value: 'en', label: 'English', flag: '🇬🇧' },
  { value: 'ar', label: 'العربية', flag: '🇸🇦' },
  { value: 'es', label: 'Español', flag: '🇪🇸' },
  { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
];

const tourSteps = [
  {
    title: 'Tableau de bord',
    description: 'Visualisez l\'activité de vos projets, les statistiques et les notifications importantes en un coup d\'œil.',
    icon: Monitor,
  },
  {
    title: 'Assistant IA',
    description: 'Discutez avec notre IA pour générer du code, déboguer ou obtenir des recommandations architecturales.',
    icon: Lightbulb,
  },
  {
    title: 'Projets',
    description: 'Créez et gérez vos projets avec déploiement en un clic vers Vercel, Netlify ou Supabase.',
    icon: Layers,
  },
  {
    title: 'Équipes',
    description: 'Collaborez avec votre équipe en temps réel avec des permissions granulaires et un historique complet.',
    icon: Users,
  },
  {
    title: 'Déploiements',
    description: 'Déployez en continu avec des pipelines CI/CD intégrés et des aperçus de preview automatiques.',
    icon: Rocket,
  },
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
              i < current
                ? 'bg-violet-700 text-white'
                : i === current
                  ? 'bg-violet-700/30 text-violet-300 border-2 border-violet-500'
                  : 'bg-slate-800 text-slate-600 border border-slate-700'
            }`}
          >
            {i < current ? <Check className="h-4 w-4" /> : i + 1}
          </div>
          {i < total - 1 && (
            <div className={`w-8 h-0.5 mx-1 ${i < current ? 'bg-violet-700' : 'bg-slate-700'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function Step1Profile({ form, setForm, errors }: StepProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-white text-xl font-bold">Configurez votre profil</h2>
        <p className="text-slate-400 text-sm mt-1">Votre identité sur WormGod.ai</p>
      </div>

      <div className="flex justify-center">
        <label className="relative cursor-pointer group">
          <div className="w-24 h-24 bg-slate-800 border-2 border-dashed border-slate-600 rounded-full flex items-center justify-center group-hover:border-violet-500 transition-colors overflow-hidden">
            {form.avatar ? (
              <img src={form.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <Upload className="h-8 w-8 text-slate-500 group-hover:text-violet-400 transition-colors" />
            )}
          </div>
          <input type="file" accept="image/*" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = () => setForm({ ...form, avatar: reader.result as string });
              reader.readAsDataURL(file);
            }
          }} />
          <span className="absolute -bottom-1 -right-1 bg-slate-800 border border-slate-700 rounded-full p-1.5">
            <Upload className="h-3.5 w-3.5 text-slate-400" />
          </span>
        </label>
      </div>

      <Input
        label="Pseudo"
        placeholder="Votre pseudo"
        value={form.pseudo}
        error={errors.pseudo}
        onChange={(e) => setForm({ ...form, pseudo: e.target.value })}
      />

      <div>
        <label className="text-sm font-medium text-slate-300 mb-1.5 block">Bio</label>
        <textarea
          placeholder="Parlez-nous de vous..."
          value={form.bio}
          onChange={(e) => setForm({ ...form, bio: e.target.value })}
          rows={3}
          className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors resize-none"
        />
        <p className="text-xs text-slate-500 mt-1">{form.bio.length}/160</p>
      </div>
    </div>
  );
}

function Step2Preferences({ form, setForm }: StepProps) {
  const { theme, setTheme } = useTheme();
  const [frameworkSearch, setFrameworkSearch] = useState('');
  const filteredFrameworks = frameworks.filter((f) =>
    f.label.toLowerCase().includes(frameworkSearch.toLowerCase())
  );
  const [showFrameworkDropdown, setShowFrameworkDropdown] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-white text-xl font-bold">Vos préférences</h2>
        <p className="text-slate-400 text-sm mt-1">Personnalisez votre expérience</p>
      </div>

      <div className="relative">
        <label className="text-sm font-medium text-slate-300 mb-1.5 block">Framework préféré</label>
        <button
          type="button"
          onClick={() => setShowFrameworkDropdown(!showFrameworkDropdown)}
          className="w-full bg-slate-800 text-slate-100 rounded-lg px-3 py-2 text-sm border border-slate-700 hover:border-slate-600 transition-colors flex items-center justify-between"
        >
          <span className={form.framework ? 'text-slate-100' : 'text-slate-500'}>
            {form.framework ? frameworks.find((f) => f.value === form.framework)?.label : 'Sélectionnez un framework'}
          </span>
          <ChevronRight className={`h-4 w-4 text-slate-500 transition-transform ${showFrameworkDropdown ? 'rotate-90' : ''}`} />
        </button>
        {showFrameworkDropdown && (
          <>
            <div className="absolute z-10 w-full mt-1 bg-slate-800 border border-slate-700 rounded-lg overflow-hidden shadow-xl">
              <div className="p-2 border-b border-slate-700">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={frameworkSearch}
                  onChange={(e) => setFrameworkSearch(e.target.value)}
                  className="w-full bg-slate-900 text-slate-100 placeholder-slate-500 rounded-md px-2.5 py-1.5 text-sm border border-slate-700 focus:border-violet-500 focus:outline-none"
                  autoFocus
                />
              </div>
              <div className="max-h-48 overflow-y-auto">
                {filteredFrameworks.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => { setForm({ ...form, framework: f.value }); setShowFrameworkDropdown(false); }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-slate-700 transition-colors ${
                      form.framework === f.value ? 'text-violet-400 bg-violet-500/10' : 'text-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                {filteredFrameworks.length === 0 && (
                  <p className="text-slate-500 text-sm text-center py-3">Aucun résultat</p>
                )}
              </div>
            </div>
            <div className="fixed inset-0 z-0" onClick={() => setShowFrameworkDropdown(false)} />
          </>
        )}
      </div>

      <div>
        <label className="text-sm font-medium text-slate-300 mb-2 block">Langue</label>
        <div className="grid grid-cols-5 gap-2">
          {languages.map((l) => (
            <button
              key={l.value}
              type="button"
              onClick={() => setForm({ ...form, language: l.value })}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg border transition-colors text-xs ${
                form.language === l.value
                  ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                  : 'border-slate-700 hover:border-slate-600 text-slate-400'
              }`}
            >
              <span className="text-base">{l.flag}</span>
              <span>{l.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-300 mb-2 block">Thème</label>
        <div className="grid grid-cols-3 gap-2">
          {(['dark', 'light', 'system'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={`flex items-center justify-center gap-2 p-3 rounded-lg border transition-colors text-sm ${
                theme === t
                  ? 'border-violet-500 bg-violet-500/10 text-violet-300'
                  : 'border-slate-700 hover:border-slate-600 text-slate-400'
              }`}
            >
              {t === 'dark' ? <Monitor className="h-4 w-4" /> : t === 'light' ? <Smartphone className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
              {t === 'dark' ? 'Sombre' : t === 'light' ? 'Clair' : 'Système'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Step3FirstProject({ form, setForm, skip, goNext }: StepProps) {
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  const handleCreate = () => {
    const e: Record<string, string> = {};
    if (!form.projectName.trim()) e.projectName = 'Le nom du projet est requis';
    setLocalErrors(e);
    if (Object.keys(e).length === 0) goNext();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-white text-xl font-bold">Premier projet</h2>
        <p className="text-slate-400 text-sm mt-1">Créez votre premier projet ou passez cette étape</p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
        <Input
          label="Nom du projet"
          placeholder="Mon super projet"
          value={form.projectName}
          error={localErrors.projectName}
          onChange={(e) => { setForm({ ...form, projectName: e.target.value }); setLocalErrors({}); }}
        />

        <div className="mt-4">
          <label className="text-sm font-medium text-slate-300 mb-1.5 block">Description (optionnelle)</label>
          <textarea
            placeholder="Décrivez votre projet en quelques mots..."
            value={form.projectDescription}
            onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
            rows={3}
            className="w-full bg-slate-800 text-slate-100 placeholder-slate-500 rounded-lg px-3 py-2 text-sm border border-slate-700 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30 transition-colors resize-none"
          />
        </div>

        <div className="flex gap-3 mt-6">
          <Button variant="primary" onClick={handleCreate} className="flex-1">
            Créer le projet
          </Button>
          <Button variant="ghost" onClick={skip} icon={SkipForward} className="flex-1">
            Passer
          </Button>
        </div>
      </div>
    </div>
  );
}

function Step4Tour({ goNext }: StepProps) {
  const [tourIndex, setTourIndex] = useState(0);
  const current = tourSteps[tourIndex];

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-white text-xl font-bold">Visite guidée</h2>
        <p className="text-slate-400 text-sm mt-1">Découvrez les fonctionnalités principales</p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 min-h-[240px] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
          <div className="w-16 h-16 bg-violet-700/20 rounded-2xl flex items-center justify-center">
            <current.icon className="h-8 w-8 text-violet-400" />
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold">{current.title}</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-sm">{current.description}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-700">
          <div className="flex gap-1.5">
            {tourSteps.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === tourIndex ? 'bg-violet-500' : i < tourIndex ? 'bg-slate-600' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {tourIndex > 0 && (
              <Button variant="ghost" size="sm" onClick={() => setTourIndex(tourIndex - 1)}>
                Précédent
              </Button>
            )}
            {tourIndex < tourSteps.length - 1 ? (
              <Button size="sm" onClick={() => setTourIndex(tourIndex + 1)}>
                Suivant
              </Button>
            ) : (
              <Button size="sm" onClick={goNext}>
                Terminer
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const steps = [
  { key: 'profile', label: 'Profil', component: Step1Profile },
  { key: 'preferences', label: 'Préférences', component: Step2Preferences },
  { key: 'project', label: 'Projet', component: Step3FirstProject },
  { key: 'tour', label: 'Tour', component: Step4Tour },
];

export default function Onboarding() {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<OnboardingForm>({
    pseudo: '',
    bio: '',
    avatar: null,
    framework: '',
    language: 'fr',
    projectName: '',
    projectDescription: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const totalSteps = steps.length;
  const progress = ((step + 1) / totalSteps) * 100;
  const StepComponent = steps[step].component;
  const isFirst = step === 0;
  const isLast = step === totalSteps - 1;

  const goNext = () => {
    if (isLast) {
      navigate('/dashboard');
    } else {
      setStep(step + 1);
    }
  };

  const goPrev = () => {
    if (!isFirst) setStep(step - 1);
  };

  const skip = () => {
    if (isLast) {
      navigate('/dashboard');
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
          <div className="mb-6">
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-violet-700 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <StepIndicator current={step} total={totalSteps} />

          <div className="mt-8">
            <StepComponent
              form={form}
              setForm={setForm}
              errors={errors}
              setErrors={setErrors}
              goNext={goNext}
              goPrev={goPrev}
              skip={skip}
              currentStep={step}
              totalSteps={totalSteps}
            />
          </div>

          {step < 2 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-800">
              <Button
                variant="ghost"
                onClick={goPrev}
                disabled={isFirst}
                icon={ChevronLeft}
              >
                Retour
              </Button>

              <Button
                variant="ghost"
                onClick={skip}
                icon={SkipForward}
              >
                Passer
              </Button>

              <Button onClick={goNext} icon={ChevronRight} iconPosition="right">
                Continuer
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
