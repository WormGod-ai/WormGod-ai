import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertTriangle, CheckCircle, ArrowLeft } from 'lucide-react';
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

export default function ResetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const token = searchParams.get('token');
  const expired = !token || token === 'expired';

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState(false);

  const strength = getPasswordStrength(form.password);
  const { label: strengthLabel, color: strengthColor, width: strengthWidth } = strengthConfig[strength];

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.password) e.password = 'Le mot de passe est requis';
    else if (form.password.length < 6) e.password = 'Minimum 6 caractères';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Les mots de passe ne correspondent pas';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 1000));
      await login('user@example.com', form.password);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch {
      setServerError('Une erreur est survenue. Le lien a peut-être expiré.');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
    setErrors({ ...errors, [field]: '' });
  };

  if (expired) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="h-7 w-7 text-red-400" />
          </div>
          <h1 className="text-white text-xl font-bold mb-2">Lien expiré</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Ce lien de réinitialisation a expiré ou est invalide. Veuillez en demander un nouveau.
          </p>
          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-2 mt-6 text-sm text-violet-400 hover:text-violet-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Demander un nouveau lien
          </Link>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-7 w-7 text-emerald-400" />
          </div>
          <h1 className="text-white text-xl font-bold mb-2">Mot de passe réinitialisé</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Votre mot de passe a été modifié avec succès. Redirection vers la connexion...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-violet-700 rounded-xl flex items-center justify-center mb-4">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <h1 className="text-white text-2xl font-bold">Nouveau mot de passe</h1>
          <p className="text-slate-400 text-sm mt-1 text-center">
            Choisissez un nouveau mot de passe sécurisé.
          </p>
        </div>

        {serverError && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <Input
              label="Nouveau mot de passe"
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

          <Button type="submit" loading={loading} className="w-full">
            Réinitialiser
          </Button>
        </form>

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 mt-6 text-sm text-slate-400 hover:text-slate-300 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la connexion
        </Link>
      </div>
    </div>
  );
}
