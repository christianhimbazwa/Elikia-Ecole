import React, { useState } from 'react';
import { ArrowRight, Phone, UserCheck } from 'lucide-react';
import { DRC_PROVINCES, EDUCATION_LEVELS } from '../data/drcData';
import { StudentProfile } from '../types/education';
import {
  loginOrCreateDemoStudent,
  loginWithPhone,
  registerStudent,
} from '../utils/storage';

interface AuthViewProps {
  onSuccess: (student: StudentProfile) => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onSuccess }) => {
  const [tab, setTab] = useState<'register' | 'login'>('register');

  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [province, setProvince] = useState('Kinshasa');
  const [educationLevel, setEducationLevel] = useState(EDUCATION_LEVELS[2]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = registerStudent({
      phone,
      fullName,
      province,
      educationLevel,
    });
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    onSuccess(res.student);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const res = loginWithPhone(phone);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    onSuccess(res.student);
  };

  const handleDemo = () => {
    const demoStudent = loginOrCreateDemoStudent();
    onSuccess(demoStudent);
  };

  return (
    <div className="mx-auto max-w-xl pt-4 space-y-6">
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
          {tab === 'register' ? 'Créer votre compte élève' : 'Se connecter à Elikia École'}
        </h1>
        <p className="text-sm sm:text-base text-[#5C574D]">
          Inscription simple avec votre numéro de téléphone congolais pour suivre vos
          leçons, vos scores et votre série de jours.
        </p>
      </div>

      <div className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-6">
        {/* Segmented mode switch */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F3F0E8]">
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setErrorMsg(null);
            }}
            className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'register'
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            Nouveau compte
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setErrorMsg(null);
            }}
            className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              tab === 'login'
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            Déjà inscrit
          </button>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/40 p-4 text-sm text-[#A83B24] font-medium"
          >
            {errorMsg}
          </div>
        )}

        {tab === 'register' ? (
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="reg-phone"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Numéro de téléphone (RDC)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex. 081 234 5678 ou +243 812 345 678"
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] font-mono-num focus:outline-2 focus:outline-[#0B5CAD]"
                />
              </div>
              <p className="text-xs text-[#5C574D]">
                Vos données restent privées et servent uniquement à sauvegarder votre progression.
              </p>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-name"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Nom complet
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex. Marie-Claire Mutombo"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] focus:outline-2 focus:outline-[#0B5CAD]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-province"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Province
                </label>
                <select
                  id="reg-province"
                  value={province}
                  onChange={(e) => setProvince(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] focus:outline-2 focus:outline-[#0B5CAD]"
                >
                  {DRC_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-level"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Niveau d’études
                </label>
                <select
                  id="reg-level"
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full min-h-[48px] px-3.5 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] focus:outline-2 focus:outline-[#0B5CAD]"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Créer mon compte et commencer</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="login-phone"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Numéro de téléphone enregistré
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ex. 081 234 5678"
                  className="w-full min-h-[48px] pl-10 pr-4 py-3 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base text-[#1A1916] font-mono-num focus:outline-2 focus:outline-[#0B5CAD]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Ouvrir mon espace élève</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>
          </form>
        )}

        {/* Quick demo entry for immediate evaluation */}
        <div className="pt-5 border-t border-[#E6E2D8] space-y-3">
          <p className="text-xs text-[#5C574D]">
            Vous souhaitez tester l’application tout de suite avec un profil déjà avancé ?
          </p>
          <button
            type="button"
            onClick={handleDemo}
            className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-sm font-semibold text-[#1A1916] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <UserCheck className="w-4 h-4 shrink-0" />
            <span>Essayer avec le compte élève Amani (Nord-Kivu)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
