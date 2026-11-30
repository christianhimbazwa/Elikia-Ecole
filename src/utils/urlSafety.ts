export function safeExternalHref(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;
  // Block explicit dangerous schemes before fallback normalization
  if (/^(javascript|data|vbscript|file|blob):/i.test(trimmed)) {
    return null;
  }
  const candidate =
    trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : trimmed.includes('.') && !trimmed.includes(':')
      ? `https://${trimmed}`
      : null;

  if (!candidate) return null;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function safeYouTubeEmbedUrl(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:') return null;
    if (
      parsed.hostname !== 'www.youtube-nocookie.com' &&
      parsed.hostname !== 'www.youtube.com'
    ) {
      return null;
    }
    const match = parsed.pathname.match(/^\/embed\/([A-Za-z0-9_-]{6,20})$/);
    if (!match) return null;
    return `https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=1&rel=0`;
  } catch {
    return null;
  }
}

export function safeImageSrc(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;
  // Relative bundled or public static image paths
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  // Safe compressed raster image data URLs only (never SVG)
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }
  return safeExternalHref(trimmed);
}
