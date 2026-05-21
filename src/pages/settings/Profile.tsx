import React, { useState, useRef } from 'react';
import { Camera, Github, Twitter, Linkedin, Save, Check, X } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export function Profile() {
  const [avatar, setAvatar] = useState<string | null>(null);
  const [name, setName] = useState('Alexandre Martin');
  const [pseudo, setPseudo] = useState('alexmartin');
  const [email, setEmail] = useState('alex@example.com');
  const [emailChanged, setEmailChanged] = useState(false);
  const [bio, setBio] = useState('Développeur full-stack passionné par l\'IA générative. Créateur de projets innovants avec WormGod.ai.');
  const [github, setGithub] = useState('alexmartin');
  const [twitter, setTwitter] = useState('alexmartin_dev');
  const [linkedin, setLinkedin] = useState('alexmartin');
  const fileRef = useRef<HTMLInputElement>(null);
  const [saved, setSaved] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Profil</h1>
        <p className="text-sm text-slate-500 mt-1">Gérez vos informations personnelles</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pb-6 border-b border-slate-800 mb-6">
          <div className="relative group">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white overflow-hidden">
              {avatar ? (
                <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                'AM'
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Camera className="h-6 w-6 text-white" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-100">{name}</h3>
            <p className="text-sm text-slate-500">{email}</p>
            <p className="text-xs text-slate-600 mt-1">Cliquez sur l'avatar pour le modifier (carré recadré en cercle)</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Nom complet" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Pseudo" value={pseudo} onChange={(e) => setPseudo(e.target.value)} hint="Identifiant unique" />
          </div>

          <div>
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setEmailChanged(true); }}
            />
            {emailChanged && (
              <div className="mt-2 flex items-center gap-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                <X className="h-4 w-4 text-amber-400" />
                <span className="text-xs text-amber-400">Email modifié. Un email de vérification va vous être envoyé.</span>
                <button className="ml-auto text-xs font-medium text-violet-400 hover:text-violet-300">Renvoyer</button>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => {
                if (e.target.value.length <= 160) setBio(e.target.value);
              }}
              rows={3}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 resize-none"
            />
            <p className="text-xs text-slate-500 mt-1 text-right">{bio.length}/160</p>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h4 className="text-sm font-semibold text-slate-300 mb-3">Liens sociaux</h4>
            <div className="space-y-3">
              <div className="relative">
                <Github className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="Nom d'utilisateur GitHub"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div className="relative">
                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={twitter}
                  onChange={(e) => setTwitter(e.target.value)}
                  placeholder="Nom d'utilisateur Twitter"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
              </div>
              <div className="relative">
                <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  placeholder="Nom d'utilisateur LinkedIn"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-10 pr-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-6 pt-4 border-t border-slate-800">
          <Button
            icon={saved ? Check : Save}
            variant={saved ? 'primary' : 'primary'}
            onClick={handleSave}
            className={saved ? 'bg-emerald-600 hover:bg-emerald-500' : ''}
          >
            {saved ? 'Enregistré !' : 'Enregistrer'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
