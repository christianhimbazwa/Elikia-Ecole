import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  Course,
  PaymentProvider,
  PaymentReceipt,
  StudentEntitlement,
  StudentProfile,
  SubscriptionPlanId,
} from '../types/education';
import {
  ADMIN_WHATSAPP_DISPLAY,
  ADMIN_WHATSAPP_LOCAL,
  buildPaymentWhatsAppUrl,
  formatCdf,
  formatUsd,
  getCoursePriceCdf,
  getCoursePriceUsd,
  hasActivePass,
  PAYMENT_PROVIDERS,
  PaymentCurrency,
  redeemSchoolCode,
  SUBSCRIPTION_PLANS,
} from '../utils/billingStorage';

interface PricingViewProps {
  student: StudentProfile | null;
  entitlement: StudentEntitlement;
  targetCourse: Course | null;
  onBack: () => void;
  onEntitlementUpdated: (next: StudentEntitlement) => void;
  onOpenTargetCourse: (courseId: string) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  student,
  entitlement,
  targetCourse,
  onBack,
  onEntitlementUpdated,
  onOpenTargetCourse,
}) => {
  const [selectedKind, setSelectedKind] = useState<'plan' | 'course'>(
    targetCourse && !targetCourse.isFree ? 'course' : 'plan'
  );
  const [selectedPlanId, setSelectedPlanId] =
    useState<SubscriptionPlanId>('trimestriel');
  const [currency, setCurrency] = useState<PaymentCurrency>('USD');
  const [provider, setProvider] = useState<PaymentProvider>('mpesa');
  const [phone, setPhone] = useState<string>(student?.phone ?? '');
  const [schoolCode, setSchoolCode] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<PaymentReceipt | null>(null);

  const passActive = hasActivePass(entitlement);
  const activePlan = SUBSCRIPTION_PLANS.find(
    (p) => p.id === entitlement.activePlanId
  );

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ??
    SUBSCRIPTION_PLANS[1];

  const amountCdf =
    selectedKind === 'course' && targetCourse
      ? getCoursePriceCdf(targetCourse)
      : selectedPlan.priceCdf;
  const amountUsd =
    selectedKind === 'course' && targetCourse
      ? getCoursePriceUsd(targetCourse)
      : selectedPlan.priceUsd;

  const selectedItemLabel =
    selectedKind === 'course' && targetCourse
      ? `Cours : ${targetCourse.title}`
      : `${selectedPlan.name} (${selectedPlan.durationDays} jours)`;

  const providerLabel =
    PAYMENT_PROVIDERS.find((p) => p.id === provider)?.label ?? 'Mobile Money';

  const whatsappHref = buildPaymentWhatsAppUrl({
    itemLabel: selectedItemLabel,
    amountCdf,
    amountUsd,
    currency,
    providerLabel,
    studentName: student?.fullName,
    studentPhone: phone.trim() || undefined,
  });

  const primaryAmountLabel =
    currency === 'USD' ? formatUsd(amountUsd) : formatCdf(amountCdf);
  const secondaryAmountLabel =
    currency === 'USD' ? formatCdf(amountCdf) : formatUsd(amountUsd);

  const handleCopyNumber = () => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(ADMIN_WHATSAPP_LOCAL);
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setReceipt(null);
    setIsRedeeming(true);

    const res = await redeemSchoolCode({
      studentId: student?.id ?? null,
      phone,
      code: schoolCode,
    });

    setIsRedeeming(false);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }

    onEntitlementUpdated(res.entitlement);
    setReceipt(res.receipt);
    setSchoolCode('');
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 pt-2">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-[#1A1916] hover:bg-[#F3F0E8] inline-flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Retour</span>
        </button>

        {passActive && entitlement.planExpiresAt && (
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#157A52] bg-[#EAF4EE] border border-[#157A52]/25 px-3.5 py-2 rounded-xl">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              {activePlan?.name ?? 'Pass Elikia'} actif jusqu’au{' '}
              {new Intl.DateTimeFormat('fr-FR').format(
                new Date(entitlement.planExpiresAt)
              )}
            </span>
          </div>
        )}
      </div>

      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
          Tarifs & Pass Elikia
        </h1>
        <p className="text-base text-[#5C574D] max-w-2xl">
          Les cours d’initiation, le dictionnaire et les actualités RDC restent
          gratuits. Pour payer une formation avancée ou un Pass Elikia,
          contactez directement notre WhatsApp{' '}
          <strong className="font-mono-num text-[#1A1916]">
            {ADMIN_WHATSAPP_DISPLAY}
          </strong>
          .
        </p>
      </div>

      {/* Receipt confirmation banner */}
      {receipt && (
        <div
          role="status"
          className="rounded-3xl bg-[#EAF4EE] border border-[#157A52]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#157A52] inline-flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Accès débloqué avec succès !</span>
            </p>
            <p className="text-sm text-[#1A1916]">
              Référence :{' '}
              <strong className="font-mono-num">{receipt.reference}</strong>
              {receipt.amountCdf > 0 && (
                <> · Montant : {formatCdf(receipt.amountCdf)}</>
              )}
            </p>
          </div>
          {targetCourse && (
            <button
              type="button"
              onClick={() => onOpenTargetCourse(targetCourse.id)}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#157A52] hover:opacity-95 text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ouvrir le cours maintenant
            </button>
          )}
        </div>
      )}

      {/* Optional single-course card when opened from a locked course */}
      {targetCourse && !targetCourse.isFree && (
        <section className="rounded-3xl bg-[#FBF2E3] border border-[#D98218]/35 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#9A5800]">
              Option à l’unité · Accès permanent à ce cours
            </p>
            <h2 className="font-display text-xl font-bold text-[#1A1916]">
              {targetCourse.title}
            </h2>
            <p className="text-sm text-[#5C574D]">
              Toutes les leçons, audio, quiz et enregistrement hors-ligne pour{' '}
              <strong className="text-[#1A1916]">
                {formatCdf(getCoursePriceCdf(targetCourse))}
              </strong>{' '}
              ({formatUsd(getCoursePriceUsd(targetCourse))}).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedKind('course')}
            className={`min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedKind === 'course'
                ? 'bg-[#B86B00] text-white'
                : 'bg-[#FFFFFF] text-[#1A1916] border border-[#E6E2D8]'
            }`}
          >
            {selectedKind === 'course'
              ? 'Sélectionné · À l’unité'
              : `Débloquer (${formatCdf(getCoursePriceCdf(targetCourse))})`}
          </button>
        </section>
      )}

      {/* 3 Pass Elikia Plans */}
      <section aria-label="Formules Pass Elikia" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1A1916]">
            Pass Elikia (accès illimité)
          </h2>

          <div
            role="group"
            aria-label="Devise d’affichage"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3F0E8]"
          >
            <button
              type="button"
              onClick={() => setCurrency('USD')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                currency === 'USD'
                  ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Dollars ($ USD)
            </button>
            <button
              type="button"
              onClick={() => setCurrency('CDF')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                currency === 'CDF'
                  ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              Francs (FC)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isSelected =
              selectedKind === 'plan' && selectedPlanId === plan.id;

            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setSelectedKind('plan');
                  setSelectedPlanId(plan.id);
                }}
                className={`text-left flex flex-col justify-between rounded-3xl p-6 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-2 border-[#0B5CAD] shadow-sm'
                    : 'bg-[#FFFFFF] border-[#E6E2D8] hover:border-[#0B5CAD]/50'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg font-bold text-[#1A1916]">
                      {plan.name}
                    </span>
                    {plan.badge && (
                      <span className="text-[11px] font-semibold text-[#B86B00] bg-[#FBF2E3] px-2.5 py-1 rounded-lg">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <p className="font-display text-3xl font-bold text-[#1A1916] tabular-nums">
                      {currency === 'USD'
                        ? formatUsd(plan.priceUsd)
                        : formatCdf(plan.priceCdf)}
                    </p>
                    <p className="text-xs text-[#5C574D] tabular-nums">
                      ou{' '}
                      {currency === 'USD'
                        ? formatCdf(plan.priceCdf)
                        : formatUsd(plan.priceUsd)}{' '}
                      · {plan.durationDays} jours
                    </p>
                  </div>

                  <p className="text-sm text-[#5C574D]">{plan.description}</p>

                  <ul className="space-y-2 pt-2 border-t border-[#E6E2D8]">
                    {plan.features.map((feat, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#1A1916] flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#157A52] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 w-full min-h-[44px] rounded-xl text-sm font-semibold flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#0B5CAD] text-white'
                      : 'bg-[#F3F0E8] text-[#1A1916]'
                  }`}
                >
                  {isSelected ? 'Formule sélectionnée' : 'Choisir cette formule'}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* WhatsApp Payment Contact & Activation Code Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* WhatsApp Payment Box */}
        <section className="lg:col-span-7 rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-5 h-5 text-[#157A52]" />
              <h2 className="font-display text-xl font-bold text-[#1A1916]">
                Payer via WhatsApp
              </h2>
            </div>
            <span className="font-mono-num text-sm font-bold text-[#0B5CAD]">
              {primaryAmountLabel} ({secondaryAmountLabel})
            </span>
          </div>

          <div className="rounded-2xl bg-[#EAF4EE] border border-[#157A52]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#157A52]">
                Contact officiel pour tout paiement (USD ou FC)
              </p>
              <p className="font-mono-num text-xl font-bold text-[#1A1916]">
                {ADMIN_WHATSAPP_DISPLAY}{' '}
                <span className="text-sm font-normal text-[#5C574D]">
                  (+243 995 435 780)
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyNumber}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center cursor-pointer"
            >
              {copiedPhone ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#157A52]" />
                  <span>Copié</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copier {ADMIN_WHATSAPP_LOCAL}</span>
                </>
              )}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-[#5C574D]">
            Choix actuel :{' '}
            <strong className="text-[#1A1916]">{selectedItemLabel}</strong>.
            Réglez en <strong className="text-[#1A1916]">Dollars ($)</strong> ou
            en <strong className="text-[#1A1916]">Francs Congolais (FC)</strong>{' '}
            via Mobile Money sur WhatsApp pour recevoir votre code d’activation.
          </p>

          {/* Currency choice inside checkout */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#5C574D]">
              Devise de paiement
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-[#EAF2FB] border-[#0B5CAD] text-[#0B5CAD]'
                    : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                }`}
              >
                <span className="block text-sm font-semibold">
                  Dollars ($ USD)
                </span>
                <span className="block text-[11px] text-[#5C574D] font-mono-num">
                  {formatUsd(amountUsd)}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setCurrency('CDF')}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  currency === 'CDF'
                    ? 'bg-[#EAF2FB] border-[#0B5CAD] text-[#0B5CAD]'
                    : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                }`}
              >
                <span className="block text-sm font-semibold">
                  Francs Congolais (FC)
                </span>
                <span className="block text-[11px] text-[#5C574D] font-mono-num">
                  {formatCdf(amountCdf)}
                </span>
              </button>
            </div>
          </div>

          {/* Preferred operator */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-[#5C574D]">
              Votre moyen de paiement préféré (en $ ou en FC)
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {PAYMENT_PROVIDERS.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setProvider(op.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    provider === op.id
                      ? 'bg-[#EAF2FB] border-[#0B5CAD] text-[#0B5CAD]'
                      : 'bg-[#FAFAF7] border-[#E6E2D8] text-[#1A1916] hover:bg-[#F3F0E8]'
                  }`}
                >
                  <span className="block text-sm font-semibold">{op.label}</span>
                  <span className="block text-[11px] text-[#5C574D]">
                    {op.hint}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Optional student phone */}
          <div className="space-y-1.5">
            <label
              htmlFor="pay-phone"
              className="block text-sm font-semibold text-[#1A1916]"
            >
              Votre numéro de téléphone (facultatif)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="pay-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ex. 081 234 5678 ou +243 991 234 567"
                className="w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base font-mono-num text-[#1A1916] focus:outline-2 focus:outline-[#0B5CAD]"
              />
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#157A52] hover:bg-[#116443] text-white text-base font-semibold inline-flex items-center justify-center gap-2.5 transition-colors"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>
              Payer {primaryAmountLabel} sur WhatsApp ({ADMIN_WHATSAPP_DISPLAY})
            </span>
          </a>
        </section>

        {/* Activation Code Box */}
        <form
          onSubmit={handleRedeem}
          className="lg:col-span-5 rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-6 sm:p-8 flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-[#B86B00]" />
              <h2 className="font-display text-xl font-bold text-[#1A1916]">
                Activer mon code reçu
              </h2>
            </div>

            <p className="text-sm text-[#5C574D] leading-relaxed">
              Après votre paiement sur WhatsApp au{' '}
              <strong className="font-mono-num text-[#1A1916]">
                {ADMIN_WHATSAPP_DISPLAY}
              </strong>
              , entrez ici le code d’activation envoyé par l’équipe Elikia École.
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/35 p-3.5 text-sm text-[#A83B24] font-medium"
              >
                {errorMsg}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="school-code-input"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Code d’activation
              </label>
              <input
                id="school-code-input"
                type="text"
                required
                value={schoolCode}
                onChange={(e) => setSchoolCode(e.target.value.toUpperCase())}
                placeholder="Ex. ELIKIA-MEN-XXXX"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-base font-mono-num uppercase text-[#1A1916] focus:outline-2 focus:outline-[#B86B00]"
              />
            </div>

            <div className="rounded-2xl bg-[#F3F0E8] p-3.5 text-xs text-[#5C574D] space-y-1">
              <p className="font-semibold text-[#1A1916] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#B86B00]" />
                <span>Gratuit vs Payant</span>
              </p>
              <p>
                Les 10 cours d’initiation, le dictionnaire et les actualités RDC
                sont gratuits. Les 9 cours avancés nécessitent un paiement via
                WhatsApp ou un code école.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isRedeeming}
            className="w-full min-h-[50px] px-5 py-3 rounded-2xl bg-[#B86B00] hover:opacity-95 disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <KeyRound className="w-4 h-4 shrink-0" />
            <span>
              {isRedeeming ? 'Vérification…' : 'Valider mon code d’accès'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
