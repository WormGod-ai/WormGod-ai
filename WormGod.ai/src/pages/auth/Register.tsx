import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Github, Chrome } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

type StrengthLevel = 0 | 1 | 2 | 3 | 4;

const strengthConfig: Record<StrengthLevel, { label: string; color: string; width: string }> = {
  0: { label: 'Très faible', color: 'bg-red-500', width: 'w-0' },
  1: { label: 'Faible', color: 'bg-red-500', width: 'w-1/4' },
  2: { label: 'Moyen', color: 'bg-orange-500', width: 'w-2/4' },
  3: { label: 'Fort', color: 'bg-yellow-500', width: 'w-3/4' },
  4: { label: 'Très fort', color: 'bg-green-500', width: 'w-full' },
};

function getPasswordStrength(password: string): StrengthLevel {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score++;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password) && /[^a-zA-Z0-9]/.test(password)) score++;
  return Math.min(score, 4) as StrengthLevel;
}

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    invitationCode: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [hasInvitationCode, setHasInvitationCode] = useState(false);
  const [acceptCGU, setAcceptCGU] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const strength = getPasswordStrength(form.password);
  const { label: strengthLabel, color: strengthColor, width: strengthWidth } = strengthConfig[strength];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Le nom est requis';
    if (!form.email) e.email = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.password) e.password = 'Le mot de passe est requis';
    else if (form.password.length < 6) e.password = 'Minimum 6 caractères';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Les mots de passe ne correspondent pas';
    if (!acceptCGU) e.cgu = 'Vous devez accepter les conditions générales';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/onboarding');
    } catch {
      setServerError('Une erreur est survenue lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-violet-700 rounded-xl flex items-center justify-center mb-4">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <h1 className="text-white text-2xl font-bold">Créer un compte</h1>
          <p className="text-slate-400 text-sm mt-1">Rejoignez WormGod.ai</p>
        </div>

        {serverError && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Nom complet"
            type="text"
            placeholder="Alexandre Martin"
            value={form.name}
            error={errors.name}
            onChange={(e) => updateField('name', e.target.value)}
          />

          <Input
            label="Email"
            type="email"
            placeholder="alex@exemple.com"
            value={form.email}
            error={errors.email}
            onChange={(e) => updateField('email', e.target.value)}
          />

          <div>
            <Input
              label="Mot de passe"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              error={errors.password}
              onChange={(e) => updateField('password', e.target.value)}
              icon={showPassword ? EyeOff : Eye}
              iconPosition="right"
              onIconClick={() => setShowPassword(!showPassword)}
            />
            {form.password && (
              <div className="mt-2">
                <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full transition-all duration-300 ${strengthColor} ${strengthWidth}`} />
                </div>
                <p className="text-xs text-slate-500 mt-1">{strengthLabel}</p>
              </div>
            )}
          </div>

          <Input
            label="Confirmer le mot de passe"
            type={showConfirm ? 'text' : 'password'}
            placeholder="••••••••"
            value={form.confirmPassword}
            error={errors.confirmPassword}
            onChange={(e) => updateField('confirmPassword', e.target.value)}
            icon={showConfirm ? EyeOff : Eye}
            iconPosition="right"
            onIconClick={() => setShowConfirm(!showConfirm)}
          />

          <label className="flex items-start gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={acceptCGU}
              onChange={(e) => { setAcceptCGU(e.target.checked); setErrors({ ...errors, cgu: '' }); }}
              className="mt-0.5 w-4 h-4 rounded border-slate-600 bg-slate-800 text-violet-600 focus:ring-violet-500/30 focus:ring-offset-0"
            />
            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
              J'accepte les{' '}
              <button type="button" className="text-violet-400 hover:text-violet-300 underline">
                Conditions Générales d'Utilisation
              </button>
            </span>
          </label>
          {errors.cgu && <p className="text-xs text-red-400 -mt-2">{errors.cgu}</p>}

          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={hasInvitationCode}
              onChange={(e) => setHasInvitationCode(e.target.checked)}
              className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-violet-600 focus:ring-violet-500/30 focus:ring-offset-0"
            />
            <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
              J'ai un code d'invitation
            </span>
          </label>

          {hasInvitationCode && (
            <Input
              label="Code d'invitation"
              type="text"
              placeholder="INVITE-XXXX"
              value={form.invitationCode}
              onChange={(e) => updateField('invitationCode', e.target.value)}
            />
          )}

          <Button type="submit" loading={loading} className="w-full">
            Créer mon compte
          </Button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-slate-700" />
          <span className="text-xs text-slate-500">ou</span>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="flex flex-col gap-3">
          <Button variant="secondary" icon={Chrome} className="w-full justify-center">
            Continuer avec Google
          </Button>
          <Button variant="secondary" icon={Github} className="w-full justify-center">
            Continuer avec GitHub
          </Button>
        </div>

        <p className="text-center text-sm text-slate-400 mt-6">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
