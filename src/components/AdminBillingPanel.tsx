import React, { useEffect, useState } from 'react';
import { Check, Copy, CreditCard, KeyRound, Plus, Wallet } from 'lucide-react';
import { SubscriptionPlanId } from '../types/education';
import {
  AdminBillingSummary,
  createAdminAccessCode,
  formatCdf,
  formatUsd,
  getAdminBillingSummary,
  SUBSCRIPTION_PLANS,
  toggleAdminAccessCode,
} from '../utils/billingStorage';

interface AdminBillingPanelProps {
  onAuthExpired?: () => void;
}

export const AdminBillingPanel: React.FC<AdminBillingPanelProps> = ({
  onAuthExpired,
}) => {
  const [summary, setSummary] = useState<AdminBillingSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [planId, setPlanId] = useState<SubscriptionPlanId>('mensuel');
  const [label, setLabel] = useState('Promotion Élèves 2026');
  const [maxUses, setMaxUses] = useState(30);
  const [creating, setCreating] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadSummary = async () => {
    setLoading(true);
    const data = await getAdminBillingSummary(onAuthExpired);
    setSummary(data);
    setLoading(false);
  };

  useEffect(() => {
    void loadSummary();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setCreating(true);
    const res = await createAdminAccessCode(
      {
        planId,
        label,
        maxUses,
      },
      onAuthExpired
    );
    setCreating(false);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    await loadSummary();
  };

  const handleToggleCode = async (code: string) => {
    setErrorMsg(null);
    const res = await toggleAdminAccessCode(code, onAuthExpired);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    await loadSummary();
  };

  const handleCopy = (code: string) => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
          Tarifs, Paiements & Codes École
        </h1>
        <p className="text-sm sm:text-base text-[#5C574D]">
          Générez des codes d’activation à envoyer sur WhatsApp (099 543 5780)
          après réception du paiement d’un élève ou d’une école.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Recettes totales</span>
            <Wallet className="w-4 h-4 text-[#157A52]" />
          </div>
          <p className="font-mono-num text-2xl font-bold text-[#1A1916]">
            {loading ? '…' : formatCdf(summary?.totalRevenueCdf ?? 0)}
          </p>
          <p className="text-xs text-[#5C574D]">
            {loading ? '' : `≈ ${formatUsd(summary?.totalRevenueUsd ?? 0)}`}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Transactions payées</span>
            <CreditCard className="w-4 h-4 text-[#0B5CAD]" />
          </div>
          <p className="font-mono-num text-2xl font-bold text-[#1A1916]">
            {loading ? '…' : summary?.paidTransactionsCount ?? 0}
          </p>
          <p className="text-xs text-[#5C574D]">M-Pesa · Airtel · Orange · Afrimoney</p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-[#5C574D]">
            <span>Pass actifs</span>
            <KeyRound className="w-4 h-4 text-[#B86B00]" />
          </div>
          <p className="font-mono-num text-2xl font-bold text-[#1A1916]">
            {loading ? '…' : summary?.activePassCount ?? 0}
          </p>
          <p className="text-xs text-[#5C574D]">Abonnements & codes activés</p>
        </div>
      </div>

      {/* Create School Code Form */}
      <form
        onSubmit={handleCreateCode}
        className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Plus className="w-5 h-5 text-[#0B5CAD]" />
          <h2 className="font-display text-lg font-bold text-[#1A1916]">
            Créer un nouveau code d’accès école
          </h2>
        </div>

        {errorMsg && (
          <p className="text-sm text-[#A83B24] font-medium">{errorMsg}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div className="space-y-1">
            <label
              htmlFor="code-plan"
              className="block text-xs font-semibold text-[#5C574D]"
            >
              Formule associée
            </label>
            <select
              id="code-plan"
              value={planId}
              onChange={(e) => setPlanId(e.target.value as SubscriptionPlanId)}
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
            >
              {SUBSCRIPTION_PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({formatCdf(p.priceCdf)})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2 space-y-1">
            <label
              htmlFor="code-label"
              className="block text-xs font-semibold text-[#5C574D]"
            >
              Libellé / Classe / École
            </label>
            <input
              id="code-label"
              type="text"
              required
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="code-uses"
              className="block text-xs font-semibold text-[#5C574D]"
            >
              Nb max d’élèves
            </label>
            <input
              id="code-uses"
              type="number"
              min={1}
              max={5000}
              required
              value={maxUses}
              onChange={(e) => setMaxUses(Number(e.target.value) || 1)}
              className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm font-mono-num text-[#1A1916]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
        >
          {creating ? 'Génération…' : 'Générer le code'}
        </button>
      </form>

      {/* Codes & Recent Receipts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#1A1916]">
            Codes d’activation actifs
          </h2>
          <div className="divide-y divide-[#E6E2D8]">
            {(summary?.codes ?? []).map((item) => (
              <div
                key={item.code}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-mono-num text-sm font-bold text-[#1A1916]">
                    {item.code}{' '}
                    {!item.active && (
                      <span className="text-xs font-sans font-semibold text-[#A83B24]">
                        (Désactivé)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-[#5C574D] truncate">
                    {item.label} · {item.usedCount}/{item.maxUses} utilisés
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handleToggleCode(item.code)}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] cursor-pointer"
                  >
                    {item.active ? 'Désactiver' : 'Réactiver'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.code)}
                    className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#F3F0E8] hover:bg-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedCode === item.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#157A52]" />
                        <span>Copié</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copier</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-[#1A1916]">
            Derniers paiements & activations
          </h2>
          {(summary?.receipts ?? []).length === 0 ? (
            <p className="text-sm text-[#5C574D] py-4">
              Aucune transaction enregistrée pour le moment.
            </p>
          ) : (
            <div className="divide-y divide-[#E6E2D8]">
              {(summary?.receipts ?? []).slice(0, 8).map((rcpt) => (
                <div
                  key={rcpt.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1A1916] truncate">
                      {rcpt.kind === 'course'
                        ? rcpt.courseTitle || rcpt.courseId
                        : `Pass ${rcpt.planId}`}
                    </p>
                    <p className="text-xs text-[#5C574D] font-mono-num truncate">
                      {rcpt.reference} · {rcpt.phone}
                    </p>
                  </div>
                  <span className="font-mono-num text-xs font-bold text-[#157A52] shrink-0">
                    {rcpt.amountCdf > 0 ? formatCdf(rcpt.amountCdf) : 'Code'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
