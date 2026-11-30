import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { AdItem, SectionId } from '../types/education';
import {
  AD_CATEGORY_LABELS,
  getAdActionHref,
  getEligibleAds,
  recordAdClick,
  recordAdImpression,
} from '../utils/adsStorage';
import { safeExternalHref, safeImageSrc } from '../utils/urlSafety';

interface AdSlotProps {
  placementKey: string;
  variant: 'banner' | 'sponsored-card';
  targetSection?: SectionId | 'all';
  includeAllSections?: boolean;
  lowBandwidthMode: boolean;
  isOnline: boolean;
  adIndex?: number;
  adsVersion?: number;
  onStatsChange?: () => void;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  placementKey,
  variant,
  targetSection = 'all',
  includeAllSections = false,
  lowBandwidthMode,
  isOnline,
  adIndex = 0,
  adsVersion = 0,
  onStatsChange,
}) => {
  const [imgError, setImgError] = useState(false);

  const selectedAd: AdItem | null = useMemo(() => {
    const eligible = getEligibleAds({ targetSection, isOnline });
    if (eligible.length === 0) return null;
    if (includeAllSections) {
      return eligible[adIndex % eligible.length] ?? null;
    }
    // Prefer section-targeted ad first when available
    const targeted = eligible.filter((a) => a.targetSection === targetSection);
    const pool = targeted.length > 0 ? targeted : eligible;
    return pool[adIndex % pool.length] ?? null;
  }, [targetSection, includeAllSections, isOnline, adIndex, adsVersion]);

  useEffect(() => {
    setImgError(false);
  }, [selectedAd?.id]);

  useEffect(() => {
    if (!selectedAd) return;
    recordAdImpression(selectedAd.id, placementKey);
    onStatsChange?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAd?.id, placementKey]);

  if (!selectedAd) {
    return null;
  }

  const rawHref = getAdActionHref(selectedAd);
  const href = rawHref === '#' ? null : safeExternalHref(rawHref);
  const safeImg = safeImageSrc(selectedAd.imageUrl);
  const showImage = Boolean(safeImg) && !lowBandwidthMode && !imgError;

  const handleClick = () => {
    recordAdClick(selectedAd.id);
    onStatsChange?.();
  };

  if (variant === 'banner') {
    return (
      <aside
        aria-label="Publicité partenaire"
        className="rounded-2xl bg-[#F3F0E8] border border-[#E6E2D8] p-4 sm:p-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {showImage && (
              <div className="h-16 w-20 sm:h-18 sm:w-24 rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E6E2D8] shrink-0">
                <img
                  src={safeImg ?? undefined}
                  alt={selectedAd.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C574D]">
                <span className="font-semibold text-[#1A1916]">Publicité</span>
                <span aria-hidden="true">·</span>
                <span>{selectedAd.advertiser}</span>
                <span aria-hidden="true">·</span>
                <span>{AD_CATEGORY_LABELS[selectedAd.category]}</span>
              </div>
              <p className="font-display text-base sm:text-lg font-bold text-[#1A1916] leading-snug">
                {selectedAd.title}
              </p>
              <p className="text-xs sm:text-sm text-[#5C574D] line-clamp-2">
                {selectedAd.shortText}
              </p>
            </div>
          </div>

          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClick}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FAFAF7] border border-[#E6E2D8] text-sm font-semibold text-[#0B5CAD] inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              {selectedAd.contactType === 'whatsapp' ? (
                <>
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </>
              ) : (
                <>
                  <span>Découvrir</span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </>
              )}
            </a>
          )}
        </div>
      </aside>
    );
  }

  // variant === 'sponsored-card'
  return (
    <aside
      aria-label="Carte sponsorisée"
      className="flex flex-col justify-between rounded-2xl bg-[#F3F0E8]/75 border border-[#E6E2D8] p-5 sm:p-6 space-y-4"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs text-[#5C574D]">
          <div>
            <span className="font-semibold text-[#1A1916]">Publicité</span>
            <span aria-hidden="true"> · </span>
            <span>Sponsorisé</span>
          </div>
          <span>{AD_CATEGORY_LABELS[selectedAd.category]}</span>
        </div>

        {showImage && (
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#FFFFFF] border border-[#E6E2D8]">
            <img
              src={safeImg ?? undefined}
              alt={selectedAd.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#5C574D]">{selectedAd.advertiser}</p>
          <h3 className="font-display text-lg font-bold text-[#1A1916] leading-snug">
            {selectedAd.title}
          </h3>
          <p className="text-sm text-[#5C574D] leading-relaxed">
            {selectedAd.shortText}
          </p>
        </div>
      </div>

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FAFAF7] border border-[#E6E2D8] text-sm font-semibold text-[#0B5CAD] inline-flex items-center justify-center gap-2 transition-colors"
        >
          {selectedAd.contactType === 'whatsapp' ? (
            <>
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Contacter sur WhatsApp</span>
            </>
          ) : (
            <>
              <span>Voir l’offre</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </>
          )}
        </a>
      )}
    </aside>
  );
};
