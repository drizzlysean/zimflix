import rightsModel from './rights.json';

export type CanonicalRightsStatus =
  | 'not_licensed_embed_candidate_only'
  | 'no_permission_confirmed_third_party'
  | 'unknown_no_permission_confirmed'
  | 'licensed_by_platform_not_by_zimflix'
  | 'licensed'
  | 'authorised-embed'
  | 'public-domain-verified'
  | 'pending-clearance'
  | 'rejected';

const model = rightsModel as {
  canonicalStatuses: CanonicalRightsStatus[];
  sourceMapping: Record<string, CanonicalRightsStatus>;
  fallback: CanonicalRightsStatus;
  embedAllowedStatuses: CanonicalRightsStatus[];
  artworkAllowedStatuses: CanonicalRightsStatus[];
  notes: string;
};

export const RIGHTS_MODEL = model;

/**
 * Maps research values to the canonical model. Unknown values fall back to
 * "unknown_no_permission_confirmed"; nothing is ever upgraded.
 */
export function mapSourceRightsStatus(value: string | null | undefined): CanonicalRightsStatus {
  const key = (value ?? '').trim();
  return model.sourceMapping[key] ?? model.fallback;
}

export function isCanonicalRightsStatus(value: string): value is CanonicalRightsStatus {
  return model.canonicalStatuses.includes(value as CanonicalRightsStatus);
}

/** An embed needs an explicit platform permission AND an explicit embed flag. */
export function canEmbed(
  status: CanonicalRightsStatus,
  embedSupported: boolean | null | undefined,
): boolean {
  return embedSupported === true && model.embedAllowedStatuses.includes(status);
}

/** Artwork may only be published with a cleared status and explicit commercial-use permission. */
export function canPublishArtwork(
  status: CanonicalRightsStatus,
  commercialUseAllowed: boolean | null | undefined,
): boolean {
  return commercialUseAllowed === true && model.artworkAllowedStatuses.includes(status);
}

/** Linking out and showing factual metadata are allowed except for rejected records. */
export function canLinkOut(status: CanonicalRightsStatus): boolean {
  return status !== 'rejected';
}

export function rightsLabel(status: CanonicalRightsStatus): string {
  switch (status) {
    case 'not_licensed_embed_candidate_only':
      return 'Embed candidate only';
    case 'no_permission_confirmed_third_party':
      return 'Third-party upload · no permission';
    case 'unknown_no_permission_confirmed':
      return 'Rights unknown';
    case 'licensed_by_platform_not_by_zimflix':
      return 'Licensed by platform, not Zimflix';
    case 'licensed':
      return 'Licensed';
    case 'authorised-embed':
      return 'Authorised embed';
    case 'public-domain-verified':
      return 'Public domain verified';
    case 'pending-clearance':
      return 'Pending clearance';
    case 'rejected':
      return 'Rejected';
  }
}
