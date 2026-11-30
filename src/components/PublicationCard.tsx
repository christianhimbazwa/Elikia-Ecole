import React, { useState } from 'react';
import { ExternalLink, Newspaper, Play, Video, X } from 'lucide-react';
import { SECTION_MAP } from '../data/drcData';
import { NewsArticle } from '../types/education';
import {
  safeExternalHref,
  safeImageSrc,
  safeYouTubeEmbedUrl,
} from '../utils/urlSafety';

interface PublicationCardProps {
  article: NewsArticle;
  lowBandwidthMode: boolean;
  compact?: boolean;
  onReadMore?: () => void;
}

export const PublicationCard: React.FC<PublicationCardProps> = ({
  article,
  lowBandwidthMode,
  compact = false,
  onReadMore,
}) => {
  const section = SECTION_MAP[article.sectionId];
  const [primaryImgFailed, setPrimaryImgFailed] = useState(false);
  const [fallbackImgFailed, setFallbackImgFailed] = useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const safeVideoEmbed = safeYouTubeEmbedUrl(article.videoEmbedUrl);
  const safeSourceUrl = safeExternalHref(article.sourceUrl);
  const hasVideo = Boolean(safeVideoEmbed);
  const candidateImageSrc = !primaryImgFailed
    ? article.imageUrl || section.imagePath
    : section.imagePath;
  const resolvedImageSrc = safeImageSrc(candidateImageSrc) ?? safeImageSrc(section.imagePath);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8]">
      {!lowBandwidthMode && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F3F0E8] border-b border-[#E6E2D8]">
          {isPlayingVideo && safeVideoEmbed ? (
            <div className="relative h-full w-full bg-black">
              <iframe
                src={safeVideoEmbed}
                title={article.title}
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
              <button
                type="button"
                onClick={() => setIsPlayingVideo(false)}
                aria-label="Fermer la vidéo"
                className="absolute top-2.5 right-2.5 h-9 w-9 rounded-xl bg-black/75 hover:bg-black text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : !fallbackImgFailed && resolvedImageSrc ? (
            <>
              <img
                src={resolvedImageSrc}
                alt={article.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (!primaryImgFailed && article.imageUrl && article.imageUrl !== section.imagePath) {
                    setPrimaryImgFailed(true);
                  } else {
                    setFallbackImgFailed(true);
                  }
                }}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              {hasVideo && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(true)}
                    aria-label={`Lire la vidéo : ${article.title}`}
                    className="absolute inset-0 flex items-center justify-center cursor-pointer"
                  >
                    <span className="h-14 w-14 rounded-full bg-black/75 hover:bg-[#0B5CAD] border border-white/30 text-white flex items-center justify-center shadow-lg transition-colors">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </button>
                  <div className="pointer-events-none absolute left-3 bottom-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Video className="w-3.5 h-3.5 shrink-0" />
                    <span>Vidéo</span>
                  </div>
                </>
              )}
            </>
          ) : (
            <div
              className="h-full w-full flex flex-col items-center justify-center p-4 text-center gap-2"
              style={{ backgroundColor: section.surfaceTint }}
            >
              <Newspaper className="w-8 h-8" style={{ color: section.accentHex }} />
              <span className="text-xs font-medium text-[#5C574D]">{section.title}</span>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 space-y-3">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C574D]">
            <span style={{ color: section.accentHex }} className="font-semibold">
              {section.title}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate max-w-[180px]">{article.sourceName}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.publishedLabel}</span>
          </div>

          <h3 className="font-display text-base sm:text-lg font-bold text-[#1A1916] leading-snug">
            {article.title}
          </h3>

          {!compact && article.summary && (
            <p className="text-sm text-[#5C574D] leading-relaxed line-clamp-3">
              {article.summary}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          {hasVideo && !isPlayingVideo && !lowBandwidthMode ? (
            <button
              type="button"
              onClick={() => setIsPlayingVideo(true)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B5CAD] hover:underline whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Lire la vidéo</span>
            </button>
          ) : onReadMore ? (
            <button
              type="button"
              onClick={onReadMore}
              className="text-xs sm:text-sm font-semibold text-[#5C574D] hover:text-[#1A1916] transition-colors cursor-pointer whitespace-nowrap"
            >
              Plus d’actualités
            </button>
          ) : (
            <span className="text-xs text-[#5C574D]">
              {hasVideo ? 'Vidéo' : 'Article'}
            </span>
          )}

          {safeSourceUrl && (
            <a
              href={safeSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B5CAD] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Source</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
