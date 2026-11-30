import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CreditCard,
  KeyRound,
  Lock,
  LogOut,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import {
  AdminAuthMode,
  claimInitialAdminPasscode,
  fetchAdminAuthStatus,
  loginAdminPasscode,
  logoutAdminSession,
} from '../utils/billingStorage';
import { AdminAdsView } from './AdminAdsView';
import { AdminBillingPanel } from './AdminBillingPanel';
import { AdminDictionaryPanel } from './AdminDictionaryPanel';

interface AdminViewProps {
  onAdsChanged: () => void;
  onDictionaryChanged: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  onAdsChanged,
  onDictionaryChanged,
}) => {
  const [activeTab, setActiveTab] = useState<'ads' | 'dictionary' | 'billing'>(
    'ads'
  );
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authMode, setAuthMode] = useState<AdminAuthMode>('claimed');
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const refreshAuthStatus = async () => {
    setCheckingAuth(true);
    const status = await fetchAdminAuthStatus();
    setAuthMode(status.mode);
    setAuthenticated(status.authenticated);
    setCheckingAuth(false);
  };

  useEffect(() => {
    void refreshAuthStatus();
  }, []);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (password.length < 8) {
      setAuthError('Choisissez un mot de passe d’au moins 8 caractères.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    setSubmitting(true);
    const res = await claimInitialAdminPasscode(password);
    setSubmitting(false);
    if (!res.ok) {
      setAuthError(res.error);
      await refreshAuthStatus();
      return;
    }
    setPassword('');
    setConfirmPassword('');
    setAuthMode('claimed');
    setAuthenticated(true);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!password) {
      setAuthError('Entrez le mot de passe administrateur.');
      return;
    }
    setSubmitting(true);
    const res = await loginAdminPasscode(password);
    setSubmitting(false);
    if (!res.ok) {
      setAuthError(res.error);
      return;
    }
    setPassword('');
    setAuthenticated(true);
  };

  const handleLogout = async () => {
    await logoutAdminSession();
    setAuthenticated(false);
    setPassword('');
    setConfirmPassword('');
    setAuthError(null);
    await refreshAuthStatus();
  };

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md py-16 text-center space-y-3">
        <ShieldCheck className="w-8 h-8 text-[#0B5CAD] mx-auto" />
        <p className="text-sm font-medium text-[#5C574D]">
          Vérification de l’accès administrateur…
        </p>
      </div>
    );
  }

  if (!authenticated) {
    const isFirstRunClaim = authMode === 'unclaimed';

    return (
      <div className="mx-auto max-w-md pt-6 pb-12">
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-[#EAF2FB] border border-[#0B5CAD]/20 text-[#0B5CAD] flex items-center justify-center">
              {isFirstRunClaim ? (
                <KeyRound className="w-7 h-7" />
              ) : (
                <Lock className="w-7 h-7" />
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1916]">
              {isFirstRunClaim
                ? 'Configurer l’accès Administrateur'
                : 'Espace Administrateur'}
            </h1>
            <p className="text-sm text-[#5C574D] leading-relaxed">
              {isFirstRunClaim
                ? 'Première ouverture : définissez votre mot de passe administrateur pour protéger la gestion des codes école, publicités et validations.'
                : 'Entrez votre mot de passe administrateur pour accéder à la gestion de l’école.'}
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/35 p-3.5 text-sm font-medium text-[#A83B24]"
            >
              {authError}
            </div>
          )}

          <form
            onSubmit={isFirstRunClaim ? handleClaim : handleLogin}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Mot de passe administrateur
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete={isFirstRunClaim ? 'new-password' : 'current-password'}
                required
                minLength={isFirstRunClaim ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  isFirstRunClaim ? 'Au moins 8 caractères' : '••••••••••••'
                }
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916]"
              />
            </div>

            {isFirstRunClaim && (
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password-confirm"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Confirmer le mot de passe
                </label>
                <input
                  id="admin-password-confirm"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Répétez le mot de passe"
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] disabled:opacity-60 text-white text-base font-semibold cursor-pointer transition-colors"
            >
              {submitting
                ? 'Vérification…'
                : isFirstRunClaim
                ? 'Enregistrer et ouvrir Admin'
                : 'Déverrouiller Admin'}
            </button>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 p-1 rounded-xl bg-[#F3F0E8] w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('ads')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'ads'
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            <Megaphone className="w-4 h-4 shrink-0" />
            <span>Publicités</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dictionary')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'dictionary'
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Dictionnaire (validation)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('billing')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'billing'
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>Tarifs & Codes</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => void handleLogout()}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#FAECE9] border border-[#E6E2D8] text-xs font-semibold text-[#A83B24] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <LogOut className="w-3.5 h-3.5 shrink-0" />
          <span>Verrouiller Admin</span>
        </button>
      </div>

      {activeTab === 'ads' && <AdminAdsView onAdsChanged={onAdsChanged} />}

      {activeTab === 'dictionary' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
              Validation du dictionnaire
            </h1>
            <p className="text-sm sm:text-base text-[#5C574D]">
              Relisez les mots proposés par les apprenants et publiez-les avec la
              mention « Validé ».
            </p>
          </div>
          <AdminDictionaryPanel onDictionaryChanged={onDictionaryChanged} />
        </div>
      )}

      {activeTab === 'billing' && (
        <AdminBillingPanel
          onAuthExpired={() => {
            setAuthenticated(false);
            void refreshAuthStatus();
          }}
        />
      )}
    </div>
  );
};
