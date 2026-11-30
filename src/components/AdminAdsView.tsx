import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Edit3,
  EyeOff,
  ImagePlus,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  AdCategory,
  AdItem,
  AdStatus,
  AdTargetSection,
} from '../types/education';
import {
  AD_CATEGORY_LABELS,
  AD_STATUS_LABELS,
  AD_TARGET_LABELS,
  buildAdsCsv,
  buildAdvertiserTextReport,
  compressAdImage,
  createOrUpdateAd,
  deleteAd,
  downloadCsvFile,
  getAds,
  isAdActiveToday,
  setAdStatus,
} from '../utils/adsStorage';
import { safeExternalHref } from '../utils/urlSafety';

interface AdminAdsViewProps {
  onAdsChanged: () => void;
}

function defaultStartDate(): string {
  return new Date().toISOString().slice(0, 10);
}

function defaultEndDate(): string {
  return new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
}

export const AdminAdsView: React.FC<AdminAdsViewProps> = ({ onAdsChanged }) => {
  const [ads, setAds] = useState<AdItem[]>(() => getAds());
  const [statusFilter, setStatusFilter] = useState<AdStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [advertiser, setAdvertiser] = useState('');
  const [title, setTitle] = useState('');
  const [shortText, setShortText] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  const [imageSizeKb, setImageSizeKb] = useState<number | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [contactType, setContactType] = useState<'whatsapp' | 'url'>('whatsapp');
  const [contactValue, setContactValue] = useState('');
  const [category, setCategory] = useState<AdCategory>('education');
  const [targetSection, setTargetSection] = useState<AdTargetSection>('all');
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [endDate, setEndDate] = useState(defaultEndDate);
  const [formError, setFormError] = useState<string | null>(null);

  const totalImpressions = ads.reduce((s, a) => s + a.impressions, 0);
  const totalClicks = ads.reduce((s, a) => s + a.clicks, 0);
  const activeCount = ads.filter((a) => isAdActiveToday(a)).length;
  const pendingCount = ads.filter((a) => a.status === 'en_attente').length;

  const filteredAds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ads.filter((ad) => {
      if (statusFilter !== 'all' && ad.status !== statusFilter) return false;
      if (q) {
        const hay = `${ad.advertiser} ${ad.title} ${ad.shortText}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [ads, statusFilter, searchQuery]);

  const resetForm = () => {
    setEditingId(null);
    setAdvertiser('');
    setTitle('');
    setShortText('');
    setImageUrl(undefined);
    setImageSizeKb(null);
    setImageError(null);
    setContactType('whatsapp');
    setContactValue('');
    setCategory('education');
    setTargetSection('all');
    setStartDate(defaultStartDate());
    setEndDate(defaultEndDate());
    setFormError(null);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (ad: AdItem) => {
    setEditingId(ad.id);
    setAdvertiser(ad.advertiser);
    setTitle(ad.title);
    setShortText(ad.shortText);
    setImageUrl(ad.imageUrl);
    setImageSizeKb(null);
    setImageError(null);
    setContactType(ad.contactType);
    setContactValue(ad.contactValue);
    setCategory(ad.category);
    setTargetSection(ad.targetSection);
    setStartDate(ad.startDate);
    setEndDate(ad.endDate);
    setFormError(null);
    setShowForm(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError(null);
    try {
      const compressed = await compressAdImage(file);
      setImageUrl(compressed.dataUrl);
      setImageSizeKb(compressed.sizeKb);
    } catch (err) {
      setImageError(
        err instanceof Error ? err.message : 'Impossible de compresser cette image.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (advertiser.trim().length < 2 || title.trim().length < 3 || shortText.trim().length < 5) {
      setFormError('Remplissez l’annonceur, le titre et un texte court lisible.');
      return;
    }
    if (!contactValue.trim()) {
      setFormError('Indiquez un numéro WhatsApp ou un lien web de destination.');
      return;
    }
    if (contactType === 'url' && !safeExternalHref(contactValue)) {
      setFormError('Entrez une adresse web valide commençant par https:// ou http://.');
      return;
    }
    if (contactType === 'whatsapp' && contactValue.replace(/\D/g, '').length < 8) {
      setFormError('Entrez un numéro WhatsApp valide.');
      return;
    }
    if (endDate < startDate) {
      setFormError('La date de fin doit être postérieure ou égale à la date de début.');
      return;
    }

    const updated = createOrUpdateAd({
      id: editingId ?? undefined,
      advertiser,
      title,
      shortText,
      imageUrl,
      contactType,
      contactValue,
      category,
      targetSection,
      startDate,
      endDate,
      // Les publicités hors santé créées par l'admin peuvent démarrer en attente pour validation,
      // et celles de santé démarrent OBLIGATOIREMENT en attente d'approbation manuelle.
      requestedStatus: editingId ? undefined : category === 'sante' ? 'en_attente' : 'approuvee',
    });

    setAds(updated);
    onAdsChanged();
    setShowForm(false);
    resetForm();
  };

  const handleStatusChange = (adId: string, status: AdStatus) => {
    const updated = setAdStatus(adId, status);
    setAds(updated);
    onAdsChanged();
  };

  const handleDelete = (adId: string) => {
    const updated = deleteAd(adId);
    setAds(updated);
    onAdsChanged();
  };

  const handleExportAll = () => {
    const csv = buildAdsCsv(ads);
    downloadCsvFile(`elikia-ecole-publicites-${defaultStartDate()}.csv`, csv);
  };

  const handleExportSingle = (ad: AdItem) => {
    const csv = buildAdsCsv([ad]);
    const safeName = ad.advertiser.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    downloadCsvFile(`rapport-pub-${safeName}.csv`, csv);
  };

  const handleCopyReport = async (ad: AdItem) => {
    const text = buildAdvertiserTextReport(ad);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(ad.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: download CSV if clipboard denied
      handleExportSingle(ad);
    }
  };

  return (
    <div className="space-y-8 pt-2">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
            Administration des publicités
          </h1>
          <p className="text-sm sm:text-base text-[#5C574D]">
            Créez, programmez, approuvez ou masquez les annonces sans aucune collecte de données personnelles.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportAll}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-sm font-semibold text-[#1A1916] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Exporter CSV</span>
          </button>

          <button
            type="button"
            onClick={openCreateForm}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Nouvelle publicité</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C574D]">Diffusées aujourd’hui</p>
          <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {activeCount}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C574D]">En attente d’approbation</p>
          <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#B86B00]">
            {pendingCount}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C574D]">Affichages cumulés</p>
          <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1A1916]">
            {totalImpressions}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 space-y-1">
          <p className="text-xs font-medium text-[#5C574D]">Clics cumulés</p>
          <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B5CAD]">
            {totalClicks}
          </p>
        </div>
      </div>

      {/* Health Safety Notice */}
      <div className="rounded-2xl bg-[#EAF4EE] border border-[#157A52]/30 p-4 sm:p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#157A52] shrink-0 mt-0.5" />
        <p className="text-sm text-[#1A1916] leading-relaxed">
          <strong className="font-semibold">Règle Santé :</strong> Toute publicité de catégorie{' '}
          <strong className="font-semibold">Santé</strong> est automatiquement placée en statut{' '}
          <em>En attente</em> à la création et ne s’affiche jamais tant que vous ne l’avez pas approuvée manuellement.
        </p>
      </div>

      {/* Create / Edit Form Panel */}
      {showForm && (
        <section className="rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-8 space-y-6">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E6E2D8]">
            <h2 className="font-display text-2xl font-bold text-[#1A1916]">
              {editingId ? 'Modifier la publicité' : 'Créer une publicité'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                resetForm();
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F3F0E8] text-sm font-semibold text-[#1A1916] cursor-pointer"
            >
              Annuler
            </button>
          </div>

          {formError && (
            <div className="rounded-xl bg-[#FAECE9] border border-[#A83B24]/40 p-4 text-sm font-medium text-[#A83B24]">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="ad-advertiser"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Annonceur
                </label>
                <input
                  id="ad-advertiser"
                  type="text"
                  required
                  value={advertiser}
                  onChange={(e) => setAdvertiser(e.target.value)}
                  placeholder="Ex. Librairie Saint-Paul Kinshasa"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ad-title"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Titre de l’annonce
                </label>
                <input
                  id="ad-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex. Rentrée scolaire : -15 % sur les cahiers"
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ad-text"
                className="block text-sm font-semibold text-[#1A1916]"
              >
                Texte court
              </label>
              <textarea
                id="ad-text"
                rows={2}
                required
                maxLength={180}
                value={shortText}
                onChange={(e) => setShortText(e.target.value)}
                placeholder="Message clair en 1 ou 2 phrases (max 180 caractères)."
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="ad-cat"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Catégorie
                </label>
                <select
                  id="ad-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AdCategory)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                >
                  <option value="education">Éducation</option>
                  <option value="technologie">Technologie</option>
                  <option value="sante">Santé (approbation requise)</option>
                  <option value="autre">Autre</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ad-target"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Section ciblée
                </label>
                <select
                  id="ad-target"
                  value={targetSection}
                  onChange={(e) => setTargetSection(e.target.value as AdTargetSection)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                >
                  <option value="all">Toutes les sections</option>
                  <option value="sante">Santé</option>
                  <option value="langue">Langue</option>
                  <option value="culture">Culture</option>
                  <option value="technologie">Technologie</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ad-ctype"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Destination du clic
                </label>
                <select
                  id="ad-ctype"
                  value={contactType}
                  onChange={(e) => setContactType(e.target.value as 'whatsapp' | 'url')}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                >
                  <option value="whatsapp">Numéro WhatsApp</option>
                  <option value="url">Lien site web</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="ad-contact"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  {contactType === 'whatsapp' ? 'Numéro WhatsApp' : 'Lien URL'}
                </label>
                <input
                  id="ad-contact"
                  type="text"
                  required
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder={
                    contactType === 'whatsapp' ? '+243 812 345 678' : 'https://exemple.cd'
                  }
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ad-start"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Date de début
                </label>
                <input
                  id="ad-start"
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916] font-mono-num"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="ad-end"
                  className="block text-sm font-semibold text-[#1A1916]"
                >
                  Date de fin
                </label>
                <input
                  id="ad-end"
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] text-sm text-[#1A1916] font-mono-num"
                />
              </div>
            </div>

            {/* Compressed Image Upload */}
            <div className="rounded-2xl bg-[#FAFAF7] border border-[#E6E2D8] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#1A1916]">
                    Image légère (optionnelle, compressée automatiquement)
                  </p>
                  <p className="text-xs text-[#5C574D]">
                    Redimensionnée à 480 px max en JPEG léger pour les connexions faibles.
                  </p>
                </div>

                <label className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-xs font-semibold text-[#1A1916] inline-flex items-center gap-2 cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>Choisir une image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {imageError && <p className="text-xs text-[#A83B24]">{imageError}</p>}

              {imageUrl && (
                <div className="flex items-center gap-4 pt-1">
                  <img
                    src={imageUrl}
                    alt="Aperçu publicité"
                    className="h-16 w-24 rounded-xl object-cover border border-[#E6E2D8]"
                  />
                  <div className="space-y-1 text-xs text-[#5C574D]">
                    {imageSizeKb !== null && (
                      <p className="font-mono-num font-semibold text-[#157A52]">
                        Image compressée : {imageSizeKb} Ko
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl(undefined);
                        setImageSizeKb(null);
                      }}
                      className="text-[#A83B24] font-semibold hover:underline cursor-pointer"
                    >
                      Retirer l’image
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="min-h-[48px] px-6 py-3 rounded-xl bg-[#0B5CAD] hover:bg-[#08488A] text-white text-sm font-semibold cursor-pointer"
              >
                {editingId
                  ? 'Enregistrer les modifications'
                  : category === 'sante'
                  ? 'Créer (en attente d’approbation santé)'
                  : 'Créer et publier'}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F0E8] w-fit">
          {(
            [
              ['all', 'Toutes'],
              ['en_attente', 'En attente'],
              ['approuvee', 'Approuvées'],
              ['masquee', 'Masquées'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStatusFilter(key)}
              className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                statusFilter === key
                  ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                  : 'text-[#5C574D] hover:text-[#1A1916]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#5C574D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Chercher un annonceur ou titre…"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl bg-[#FFFFFF] border border-[#E6E2D8] text-sm text-[#1A1916]"
          />
        </div>
      </div>

      {/* Ads List */}
      {filteredAds.length === 0 ? (
        <div className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-8 text-center space-y-3">
          <p className="text-base font-semibold text-[#1A1916]">
            Aucune publicité trouvée dans cette vue.
          </p>
          <button
            type="button"
            onClick={openCreateForm}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B5CAD] text-white text-sm font-semibold cursor-pointer"
          >
            Créer une publicité
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAds.map((ad) => {
            const ctr =
              ad.impressions > 0
                ? ((ad.clicks / ad.impressions) * 100).toFixed(1)
                : '0.0';
            const activeNow = isAdActiveToday(ad);

            return (
              <article
                key={ad.id}
                className="rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    {ad.imageUrl && (
                      <img
                        src={ad.imageUrl}
                        alt={ad.title}
                        referrerPolicy="no-referrer"
                        className="h-16 w-24 rounded-xl object-cover border border-[#E6E2D8] shrink-0"
                      />
                    )}

                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C574D]">
                        {ad.status === 'approuvee' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#157A52]">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {activeNow ? 'Approuvée · Active' : 'Approuvée · Programmée'}
                            </span>
                          </span>
                        )}
                        {ad.status === 'en_attente' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#B86B00]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>En attente d’approbation</span>
                          </span>
                        )}
                        {ad.status === 'masquee' && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#A83B24]">
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Masquée</span>
                          </span>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#1A1916]">
                          {AD_CATEGORY_LABELS[ad.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{AD_TARGET_LABELS[ad.targetSection]}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#1A1916]">
                        {ad.title}
                      </h3>
                      <p className="text-xs font-medium text-[#5C574D]">
                        Annonceur : {ad.advertiser} · Du{' '}
                        <span className="font-mono-num">{ad.startDate}</span> au{' '}
                        <span className="font-mono-num">{ad.endDate}</span>
                      </p>
                      <p className="text-sm text-[#5C574D]">{ad.shortText}</p>
                    </div>
                  </div>

                  {/* Stats Block */}
                  <div className="flex items-center gap-6 rounded-xl bg-[#FAFAF7] border border-[#E6E2D8] px-4 py-3 shrink-0">
                    <div>
                      <div className="font-mono-num text-lg font-bold text-[#1A1916]">
                        {ad.impressions}
                      </div>
                      <div className="text-[11px] text-[#5C574D]">Affichages</div>
                    </div>
                    <div>
                      <div className="font-mono-num text-lg font-bold text-[#0B5CAD]">
                        {ad.clicks}
                      </div>
                      <div className="text-[11px] text-[#5C574D]">Clics</div>
                    </div>
                    <div>
                      <div className="font-mono-num text-lg font-bold text-[#1A1916]">
                        {ctr}%
                      </div>
                      <div className="text-[11px] text-[#5C574D]">Taux</div>
                    </div>
                  </div>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6E2D8]">
                  <div className="flex flex-wrap items-center gap-2">
                    {ad.status !== 'approuvee' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(ad.id, 'approuvee')}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#157A52] hover:opacity-95 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {ad.category === 'sante'
                            ? 'Approuver (Santé)'
                            : 'Approuver'}
                        </span>
                      </button>
                    )}

                    {ad.status !== 'masquee' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(ad.id, 'masquee')}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F3F0E8] hover:bg-[#E6E2D8] text-[#1A1916] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <EyeOff className="w-4 h-4" />
                        <span>Masquer</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditForm(ad)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-[#1A1916] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Modifier</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(ad.id)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#FAECE9] border border-[#E6E2D8] text-[#A83B24] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Supprimer</span>
                    </button>
                  </div>

                  {/* Export for advertiser */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyReport(ad)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-[#1A1916] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>
                        {copiedId === ad.id ? 'Rapport copié' : 'Copier bilan'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleExportSingle(ad)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAFAF7] hover:bg-[#F3F0E8] border border-[#E6E2D8] text-[#0B5CAD] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export annonceur CSV</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
