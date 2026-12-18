import type { CanonicalRightsStatus } from './rights';
import { canEmbed } from './rights';

export type ProviderId = 'youtube' | 'apple_music' | 'spotify' | 'netflix' | 'external';

export type ProviderReference = {
  provider: ProviderId;
  url: string;
  externalId: string | null;
  label: string;
  embedUrl?: string;
};

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

export function isYoutubeVideoId(value: string | null | undefined): value is string {
  return Boolean(value && YOUTUBE_ID.test(value.trim()));
}

export function youtubeWatchUrl(videoId: string): string | null {
  return isYoutubeVideoId(videoId) ? `https://www.youtube.com/watch?v=${videoId}` : null;
}

/**
 * Official YouTube embed URL. The privacy-enhanced host is used; the video's
 * own embed permission still governs whether it plays.
 */
export function youtubeEmbedUrl(videoId: string): string | null {
  return isYoutubeVideoId(videoId) ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
}

export function providerFromUrl(url: string | null | undefined): ProviderId {
  if (!url) return 'external';
  try {
    const host = new URL(url).hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtube.com' || host === 'youtu.be' || host.endsWith('.youtube.com')) return 'youtube';
    if (host === 'music.apple.com' || host.endsWith('.music.apple.com')) return 'apple_music';
    if (host === 'open.spotify.com' || host === 'spotify.com') return 'spotify';
    if (host === 'netflix.com' || host.endsWith('.netflix.com')) return 'netflix';
  } catch {
    return 'external';
  }
  return 'external';
}

const providerLabels: Record<ProviderId, string> = {
  youtube: 'YouTube',
  apple_music: 'Apple Music',
  spotify: 'Spotify',
  netflix: 'Netflix',
  external: 'External link',
};

export function providerLabel(provider: ProviderId): string {
  return providerLabels[provider];
}

/**
 * Builds a safe outbound reference. Only YouTube gets a known ID and embed URL;
 * Apple Music and Spotify are discovery links unless Zimflix holds its own
 * licence or developer credentials, which this function does not assume.
 */
export function buildProviderReference(
  url: string | null | undefined,
  youtubeVideoId?: string | null,
): ProviderReference | null {
  const provider = providerFromUrl(url);
  const videoId = isYoutubeVideoId(youtubeVideoId) ? youtubeVideoId.trim() : null;
  const resolvedUrl = url?.trim() || (videoId ? youtubeWatchUrl(videoId) : null);
  if (!resolvedUrl) return null;
  try {
    const parsed = new URL(resolvedUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  } catch {
    return null;
  }
  return {
    provider,
    url: resolvedUrl,
    externalId: provider === 'youtube' ? videoId : null,
    label: providerLabel(provider),
    embedUrl: provider === 'youtube' && videoId ? youtubeEmbedUrl(videoId) ?? undefined : undefined,
  };
}

export type PlaybackDecision =
  | { mode: 'embed'; url: string }
  | { mode: 'link'; url: string }
  | { mode: 'unavailable'; reason: string };

/**
 * Decides what the UI may do with a record. An embed is only allowed when the
 * rights status and the platform's own embed flag both permit it.
 */
export function resolvePlayback(input: {
  status: CanonicalRightsStatus;
  embedSupported: boolean | null;
  youtubeVideoId: string | null;
  accessUrl: string | null;
}): PlaybackDecision {
  const reference = buildProviderReference(input.accessUrl, input.youtubeVideoId);
  if (!reference) return { mode: 'unavailable', reason: 'No verified access URL.' };
  if (
    reference.provider === 'youtube' &&
    reference.embedUrl &&
    canEmbed(input.status, input.embedSupported)
  ) {
    return { mode: 'embed', url: reference.embedUrl };
  }
  return { mode: 'link', url: reference.url };
}
