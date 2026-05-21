import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, RotateCcw, Save, Check, X, Shield
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useToast } from '../../components/ui/Toast';
import { permissions, roleInfo } from '../../data/permissions';

type RoleId = 'super_admin' | 'admin' | 'enterprise_owner' | 'team_owner' | 'team_manager' | 'developer' | 'viewer';

const visibleRoles: RoleId[] = ['team_owner', 'team_manager', 'developer', 'viewer'];

const categories: { key: string; label: string }[] = [
  { key: 'projects', label: 'Projets' },
  { key: 'teams', label: 'Équipes' },
  { key: 'organization', label: 'Organisation' },
  { key: 'administration', label: 'Administration' },
  { key: 'account', label: 'Compte' },
];

export const TeamRoles: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>(() => {
    const initial: Record<string, Record<string, boolean>> = {};
    for (const cat of categories) {
      const catPerms = (permissions as any)[cat.key];
      if (catPerms) {
        for (const perm of catPerms) {
          const key = `${cat.key}:${perm.action}`;
          initial[key] = {};
          for (const role of visibleRoles) {
            initial[key][role] = perm.roles[role] ?? false;
          }
        }
      }
    }
    return initial;
  });

  const originalRef = React.useRef(JSON.stringify(matrix));

  const toggleCell = (permKey: string, role: RoleId) => {
    setMatrix((prev) => ({
      ...prev,
      [permKey]: { ...prev[permKey], [role]: !prev[permKey][role] },
    }));
  };

  const handleReset = () => {
    setMatrix(JSON.parse(originalRef.current));
    addToast('Permissions réinitialisées', 'info');
  };

  const handleSave = () => {
    originalRef.current = JSON.stringify(matrix);
    addToast('Permissions sauvegardées avec succès', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate(`/teams/${id}/settings`)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux paramètres
        </button>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-100">Matrice de permissions</h1>
            <p className="text-sm text-slate-500 mt-1">Personnalisez les droits de chaque rôle dans votre équipe</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" icon={RotateCcw} onClick={handleReset}>
              Réinitialiser
            </Button>
            <Button icon={Save} onClick={handleSave}>
              Sauvegarder
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900">
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-widest min-w-[200px]">
                  Actions
                </th>
                {visibleRoles.map((roleId) => {
                  const role = roleInfo.find((r) => r.id === roleId);
                  return (
                    <th key={roleId} className="px-3 py-3 text-center min-w-[120px]">
                      <Badge variant="default" className="justify-center">
                        {role?.name || roleId}
                      </Badge>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {categories.map((cat) => {
                const catPerms = (permissions as any)[cat.key];
                return catPerms ? (
                  <React.Fragment key={cat.key}>
                    <tr className="bg-slate-900/50">
                      <td
                        colSpan={visibleRoles.length + 1}
                        className="px-4 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider"
                      >
                        {cat.label}
                      </td>
                    </tr>
                    {catPerms.map((perm: { action: string; roles: Record<string, boolean> }) => {
                      const permKey = `${cat.key}:${perm.action}`;
                      return (
                        <tr key={permKey} className="hover:bg-slate-800/30 transition-colors">
                          <td className="px-4 py-2.5 text-sm text-slate-300">{perm.action}</td>
                          {visibleRoles.map((roleId) => {
                            const checked = matrix[permKey]?.[roleId] ?? false;
                            return (
                              <td key={roleId} className="px-3 py-2.5 text-center">
                                <button
                                  onClick={() => toggleCell(permKey, roleId)}
                                  className={`w-7 h-7 rounded-md flex items-center justify-center transition-all duration-150 ${
                                    checked
                                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                                      : 'bg-slate-800 text-slate-600 hover:bg-slate-700 hover:text-slate-400'
                                  }`}
                                >
                                  {checked ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                                </button>
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ) : null;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
