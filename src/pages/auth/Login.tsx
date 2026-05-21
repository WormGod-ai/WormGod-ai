import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Github, Chrome } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const { login, mockAccounts } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const validate = () => {
    const e: typeof errors = {};
    if (!form.email) e.email = "L'email est requis";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email invalide';
    if (!form.password) e.password = 'Le mot de passe est requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch {
      setServerError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-violet-700 rounded-xl flex items-center justify-center mb-4">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <h1 className="text-white text-2xl font-bold">Bon retour</h1>
          <p className="text-slate-400 text-sm mt-1">Connectez-vous à votre compte</p>
        </div>

        {serverError && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="alex@exemple.com"
            value={form.email}
            error={errors.email}
            onChange={(e) => { setForm({ ...form, email: e.target.value }); setErrors({ ...errors, email: undefined }); }}
          />

          <div>
            <Input
              label="Mot de passe"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              error={errors.password}
              onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: undefined }); }}
              icon={showPassword ? EyeOff : Eye}
              iconPosition="right"
              onIconClick={() => setShowPassword(!showPassword)}
            />
            <div className="flex justify-end mt-1">
              <Link to="/forgot-password" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">
                Mot de passe oublié ?
              </Link>
            </div>
          </div>

          <Button type="submit" loading={loading} className="w-full">
            Se connecter
          </Button>
        </form>

        <div className="mt-6 p-3 rounded-lg bg-slate-800/50 border border-slate-700">
          <p className="text-xs text-slate-400 font-medium mb-2">Comptes de démonstration :</p>
          <div className="space-y-1">
            {mockAccounts.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => setForm({ email: acc.email, password: acc.password })}
                className="w-full text-left text-xs text-slate-400 hover:text-violet-300 transition-colors py-0.5 flex justify-between"
              >
                <span className="font-medium">{acc.user.role.replace('_', ' ')}</span>
                <span>{acc.email}</span>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Cliquez pour remplir automatiquement</p>
        </div>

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
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-violet-400 hover:text-violet-300 transition-colors font-medium">
            S'inscrire
          </Link>
        </p>
      </div>
    </div>
  );
}
