import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!email) { setError("L'email est requis"); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Email invalide'); return false; }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 bg-violet-700/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="h-7 w-7 text-violet-400" />
          </div>
          <h1 className="text-white text-xl font-bold mb-2">Email envoyé</h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Si un compte existe avec cette adresse, vous recevrez un email contenant un lien de réinitialisation.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 mt-6 text-sm text-violet-400 hover:text-violet-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à la connexion
          </Link>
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
          <h1 className="text-white text-2xl font-bold">Mot de passe oublié</h1>
          <p className="text-slate-400 text-sm mt-1 text-center">
            Saisissez votre email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="alex@exemple.com"
            value={email}
            error={error}
            icon={Mail}
            onChange={(e) => { setEmail(e.target.value); setError(''); }}
          />

          <Button type="submit" loading={loading} className="w-full">
            Envoyer le lien de réinitialisation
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
