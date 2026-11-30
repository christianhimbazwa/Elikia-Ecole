import React, { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Video } from 'lucide-react';
import { SECTIONS } from '../data/drcData';
import { NewsArticle, SectionId } from '../types/education';
import {
  fetchLatestPublications,
  getCachedPublications,
  getTodayEditionBadgeLabel,
} from '../utils/newsStorage';
import { AdSlot } from './AdSlot';
import { PublicationCard } from './PublicationCard';

interface NewsViewProps {
  lowBandwidthMode: boolean;
  isOnline: boolean;
  adsVersion: number;
  onStatsChange: () => void;
}

export const NewsView: React.FC<NewsViewProps> = ({
  lowBandwidthMode,
  isOnline,
  adsVersion,
  onStatsChange,
}) => {
  const [filter, setFilter] = useState<SectionId | 'all' | 'video'>('all');
  const [publications, setPublications] = useState<NewsArticle[]>(() =>
    getCachedPublications()
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const [editionLabel, setEditionLabel] = useState<string>(() =>
    getTodayEditionBadgeLabel()
  );

  const loadPublications = async (forceRefresh = false) => {
    setEditionLabel(getTodayEditionBadgeLabel());
    if (!isOnline) return;
    setIsRefreshing(true);
    try {
      const res = await fetchLatestPublications(forceRefresh);
      if (res.items.length > 0) {
        setPublications(res.items);
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    void loadPublications(false);
    if (!isOnline) return;

    const handleFocus = () => {
      void loadPublications(false);
    };
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void loadPublications(false);
      }
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(() => {
      void loadPublications(false);
    }, 10 * 60 * 1000);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOnline]);

  const articles = useMemo(() => {
    if (filter === 'all') return publications;
    if (filter === 'video') {
      return publications.filter((a) => Boolean(a.videoEmbedUrl));
    }
    return publications.filter((a) => a.sectionId === filter);
  }, [filter, publications]);

  const targetSectionForAd: SectionId | 'all' =
    filter === 'video' ? 'all' : filter;

  return (
    <div className="space-y-8 pt-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1916]">
              Actualités RDC
            </h1>
            <span className="text-sm font-semibold text-[#0B5CAD] whitespace-nowrap">
              {editionLabel}
            </span>
          </div>
          <p className="text-base text-[#5C574D] max-w-2xl">
            Articles récents et reportages vidéo en direct dédiés exclusivement à la République démocratique du Congo, mis à jour automatiquement chaque jour.
          </p>
        </div>

        {isOnline && (
          <button
            type="button"
            disabled={isRefreshing}
            onClick={() => void loadPublications(true)}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FFFFFF] hover:bg-[#F3F0E8] disabled:opacity-60 border border-[#E6E2D8] text-sm font-semibold text-[#1A1916] inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <RefreshCw
              className={`w-4 h-4 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`}
            />
            <span>{isRefreshing ? 'Actualisation…' : 'Actualiser'}</span>
          </button>
        )}
      </div>

      {/* Section & media filter bar */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F0E8] w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            filter === 'all'
              ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
              : 'text-[#5C574D] hover:text-[#1A1916]'
          }`}
        >
          Toutes
        </button>
        <button
          type="button"
          onClick={() => setFilter('video')}
          className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
            filter === 'video'
              ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
              : 'text-[#5C574D] hover:text-[#1A1916]'
          }`}
        >
          <Video className="w-3.5 h-3.5 shrink-0" />
          <span>Vidéos</span>
        </button>
        {SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => setFilter(sec.id)}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filter === sec.id
                ? 'bg-[#FFFFFF] text-[#1A1916] shadow-xs'
                : 'text-[#5C574D] hover:text-[#1A1916]'
            }`}
          >
            {sec.title}
          </button>
        ))}
      </div>

      {!isOnline && (
        <div className="rounded-2xl bg-[#F3F0E8] border border-[#E6E2D8] p-4 text-sm text-[#5C574D]">
          Vous êtes actuellement hors-ligne. Les publications en cache restent lisibles et les annonces sponsorisées sont masquées.
        </div>
      )}

      {/* Articles + Inline Sponsored Card after 2nd article */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {articles.map((article, idx) => (
          <React.Fragment key={article.id}>
            <PublicationCard
              article={article}
              lowBandwidthMode={lowBandwidthMode}
              compact={false}
            />

            {idx === 1 && (
              <AdSlot
                placementKey={`news-feed-${filter}`}
                variant="sponsored-card"
                targetSection={targetSectionForAd}
                lowBandwidthMode={lowBandwidthMode}
                isOnline={isOnline}
                adIndex={0}
                adsVersion={adsVersion}
                onStatsChange={onStatsChange}
              />
            )}
          </React.Fragment>
        ))}

        {articles.length < 2 && (
          <AdSlot
            placementKey={`news-feed-short-${filter}`}
            variant="sponsored-card"
            targetSection={targetSectionForAd}
            lowBandwidthMode={lowBandwidthMode}
            isOnline={isOnline}
            adIndex={0}
            adsVersion={adsVersion}
            onStatsChange={onStatsChange}
          />
        )}
      </div>
    </div>
  );
};
