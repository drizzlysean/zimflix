import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PACK = join(ROOT, 'research', 'content-research-2026-12-17');
const DB = join(PACK, 'DATABASE');
const OUT = join(PACK, 'NORMALISED');
const RIGHTS_MODEL = JSON.parse(readFileSync(join(ROOT, 'lib', 'content', 'rights.json'), 'utf8'));

mkdirSync(OUT, { recursive: true });

function parseCsv(input) {
  const text = input.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') quoted = true;
    else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') field += char;
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  const header = rows.shift().map((name) => name.trim());
  return rows
    .filter((cells) => cells.some((cell) => cell !== ''))
    .map((cells) => Object.fromEntries(header.map((name, index) => [name, cells[index] ?? ''])));
}

function readCsv(name) {
  const text = readFileSync(join(DB, name), 'utf8');
  return { rows: parseCsv(text), sha256: createHash('sha256').update(text).digest('hex') };
}

function hashFile(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}

function bool(value) {
  const text = String(value ?? '').trim().toLowerCase();
  if (['true', 'yes', '1'].includes(text)) return true;
  if (['false', 'no', '0'].includes(text)) return false;
  return null;
}

function integer(value) {
  const text = String(value ?? '').trim();
  if (!/^-?\d+$/.test(text)) return null;
  return Number(text);
}

function text(value) {
  const trimmed = String(value ?? '').trim();
  return trimmed === '' ? null : trimmed;
}

function list(value) {
  const raw = text(value);
  return raw ? raw.split(/[;,]/).map((part) => part.trim()).filter(Boolean) : [];
}

function isHttpUrl(value) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function mapRights(value) {
  const key = String(value ?? '').trim();
  return RIGHTS_MODEL.sourceMapping[key] ?? RIGHTS_MODEL.fallback;
}

function inferRightsFromUsage(usageText) {
  const value = String(usageText ?? '').toLowerCase();
  if (value.includes('rights holder contact required')) return 'unknown_no_permission_confirmed';
  if (value.includes('public youtube page') || value.includes('embedding via youtube')) {
    return 'not_licensed_embed_candidate_only';
  }
  if (value.includes('publicly accessible') || value.includes('no permission confirmed')) {
    return 'unknown_no_permission_confirmed';
  }
  return RIGHTS_MODEL.fallback;
}

function duplicateIds(rows, key) {
  const counts = new Map();
  for (const row of rows) {
    const value = text(row[key]);
    if (!value) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()].filter(([, count]) => count > 1).map(([id, count]) => ({ id, count }));
}

const REQUIRED_HEADERS = {
  'content_catalog.csv': ['content_id', 'title', 'content_type', 'youtube_video_id', 'licensing_status'],
  'personalities.csv': ['personality_id', 'professional_name'],
  'channels.csv': ['channel_id', 'channel_name'],
  'media_assets.csv': ['asset_id', 'asset_type', 'original_url'],
  'sources_and_rights.csv': ['source_id', 'associated_record_id'],
};

const csvs = {};
for (const name of Object.keys(REQUIRED_HEADERS)) {
  const { rows, sha256 } = readCsv(name);
  if (rows.length === 0) throw new Error(`${name} is empty`);
  const missing = REQUIRED_HEADERS[name].filter((header) => !(header in rows[0]));
  if (missing.length) throw new Error(`${name} is missing headers: ${missing.join(', ')}`);
  csvs[name] = { rows, sha256 };
}

const contentRows = csvs['content_catalog.csv'].rows;
const personalityRows = csvs['personalities.csv'].rows;
const channelRows = csvs['channels.csv'].rows;
const assetRows = csvs['media_assets.csv'].rows;
const rightsRows = csvs['sources_and_rights.csv'].rows;

const duplicates = {
  content_id: duplicateIds(contentRows, 'content_id'),
  youtube_video_id: duplicateIds(contentRows, 'youtube_video_id'),
  personality_id: duplicateIds(personalityRows, 'personality_id'),
  channel_id: duplicateIds(channelRows, 'channel_id'),
  asset_id: duplicateIds(assetRows, 'asset_id'),
  source_id: duplicateIds(rightsRows, 'source_id'),
};
for (const [key, values] of Object.entries(duplicates)) {
  if (values.length) throw new Error(`Duplicate ${key}: ${JSON.stringify(values.slice(0, 5))}`);
}

const invalidUrls = [];
const missingRequiredFields = [];

function validateUrls(kind, id, row, fields) {
  for (const field of fields) {
    const value = text(row[field]);
    if (value && !isHttpUrl(value)) invalidUrls.push({ kind, id, field, value: value.slice(0, 300) });
  }
}

function required(kind, id, row, fields) {
  const missing = fields.filter((field) => !text(row[field]));
  if (missing.length) missingRequiredFields.push({ kind, id, fields: missing });
}

const channels = channelRows
  .map((row) => {
    validateUrls('channel', row.channel_id, row, ['channel_url', 'profile_image_url', 'banner_url']);
    required('channel', row.channel_id, row, ['channel_id', 'channel_name']);
    return {
      id: row.channel_id,
      name: row.channel_name,
      type: text(row.channel_type),
      platform: text(row.platform),
      url: isHttpUrl(row.channel_url) ? row.channel_url : null,
      ownerOrCreator: text(row.owner_or_creator),
      subscriberCount: text(row.subscriber_count),
      profileImageUrl: isHttpUrl(row.profile_image_url) ? row.profile_image_url : null,
      bannerUrl: isHttpUrl(row.banner_url) ? row.banner_url : null,
      country: text(row.country),
      primaryLanguage: text(row.primary_language),
      categories: list(row.content_categories),
      verificationStatus: text(row.verification_status),
      researchDate: text(row.research_date),
      raw: row,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const personalities = personalityRows
  .map((row) => {
    validateUrls('personality', row.personality_id, row, [
      'youtube_url', 'instagram_url', 'facebook_url', 'tiktok_url', 'website_url',
      'profile_image_url', 'channel_banner_url',
    ]);
    required('personality', row.personality_id, row, ['personality_id', 'professional_name']);
    return {
      id: row.personality_id,
      name: row.professional_name,
      stageName: text(row.stage_name),
      category: text(row.category),
      biography: text(row.biography),
      profession: text(row.profession),
      primaryGenre: text(row.primary_genre),
      links: {
        youtube: isHttpUrl(row.youtube_url) ? row.youtube_url : null,
        instagram: isHttpUrl(row.instagram_url) ? row.instagram_url : null,
        facebook: isHttpUrl(row.facebook_url) ? row.facebook_url : null,
        tiktok: isHttpUrl(row.tiktok_url) ? row.tiktok_url : null,
        website: isHttpUrl(row.website_url) ? row.website_url : null,
      },
      image: {
        profileUrl: isHttpUrl(row.profile_image_url) ? row.profile_image_url : null,
        localPath: text(row.local_image_path),
        bannerUrl: isHttpUrl(row.channel_banner_url) ? row.channel_banner_url : null,
        source: text(row.image_source),
        rightsStatus: mapRights(row.image_rights_status),
        sourceRightsValue: text(row.image_rights_status),
      },
      verificationStatus: text(row.verification_status),
      raw: row,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const content = contentRows
  .map((row) => {
    validateUrls('content', row.content_id, row, [
      'direct_access_url', 'youtube_channel_url', 'thumbnail_url', 'rights_contact_url', 'source_url',
    ]);
    required('content', row.content_id, row, ['content_id', 'title', 'content_type']);
    return {
      id: row.content_id,
      title: row.title,
      originalTitle: text(row.original_title),
      contentType: row.content_type,
      category: text(row.category),
      genre: text(row.genre),
      description: text(row.description),
      language: text(row.language),
      country: text(row.country),
      releaseYear: integer(row.release_year),
      releaseDate: text(row.release_date),
      duration: text(row.duration),
      seasonCount: integer(row.season_count),
      episodeCount: integer(row.episode_count),
      creatorOrArtist: text(row.creator_or_artist),
      productionCompany: text(row.production_company),
      publisher: text(row.publisher),
      platform: text(row.platform),
      access: {
        directUrl: isHttpUrl(row.direct_access_url) ? row.direct_access_url : null,
        youtubeVideoId: /^[A-Za-z0-9_-]{11}$/.test(text(row.youtube_video_id) ?? '') ? row.youtube_video_id : null,
        youtubeChannel: text(row.youtube_channel),
        youtubeChannelUrl: isHttpUrl(row.youtube_channel_url) ? row.youtube_channel_url : null,
        thumbnailUrl: isHttpUrl(row.thumbnail_url) ? row.thumbnail_url : null,
        localThumbnailPath: text(row.local_thumbnail_path),
        accessType: text(row.access_type),
        availabilityStatus: text(row.availability_status),
        freeOrPaid: text(row.free_or_paid),
        loginRequired: bool(row.login_required),
        embedSupported: bool(row.embed_supported),
      },
      rights: {
        sourceStatus: text(row.licensing_status),
        status: mapRights(row.licensing_status),
        rightsHolder: text(row.rights_holder),
        contactUrl: isHttpUrl(row.rights_contact_url) ? row.rights_contact_url : null,
        sourceUrl: isHttpUrl(row.source_url) ? row.source_url : null,
      },
      researchDate: text(row.research_date),
      verificationStatus: text(row.verification_status),
      notes: text(row.notes),
      raw: row,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const mediaAssets = assetRows
  .map((row) => {
    validateUrls('media_asset', row.asset_id, row, ['original_url']);
    required('media_asset', row.asset_id, row, ['asset_id', 'asset_type', 'original_url']);
    return {
      id: row.asset_id,
      contentId: text(row.associated_content_id),
      personalityId: text(row.associated_personality_id),
      type: row.asset_type,
      filename: text(row.filename),
      originalUrl: isHttpUrl(row.original_url) ? row.original_url : null,
      sourceWebsite: text(row.source_website),
      width: integer(row.width),
      height: integer(row.height),
      format: text(row.format),
      fileSize: integer(row.file_size),
      rightsHolder: text(row.rights_holder),
      rights: {
        sourceStatus: text(row.licensing_status),
        status: mapRights(row.licensing_status),
        attributionRequired: bool(row.attribution_required),
        commercialUseAllowed: bool(row.commercial_use_allowed),
      },
      downloadStatus: text(row.download_status),
      /** Binaries stay in the supplied ZIP; they are never committed to Git. */
      localStagedPath: null,
      archivePath: `MEDIA_ASSETS/${row.filename ?? ''}`,
      raw: row,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const sourcesRights = rightsRows
  .map((row) => {
    validateUrls('source_rights', row.source_id, row, ['source_url']);
    required('source_rights', row.source_id, row, ['source_id', 'associated_record_id']);
    return {
      id: row.source_id,
      recordId: row.associated_record_id,
      sourceUrl: isHttpUrl(row.source_url) ? row.source_url : null,
      sourceType: text(row.source_type),
      publisher: text(row.publisher),
      rightsHolder: text(row.rights_holder),
      usagePermissions: text(row.usage_permissions),
      canonicalStatus: inferRightsFromUsage(row.usage_permissions),
      attributionRequirements: text(row.attribution_requirements),
      contactInformation: text(row.contact_information),
      verificationNotes: text(row.verification_notes),
      researchDate: text(row.research_date),
      raw: row,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

// Manual approvals are preserved across imports. A rights review may only use
// a canonical status and must carry evidence plus a reviewer.
const approvalsPath = join(PACK, 'APPROVALS.json');
const approvals = existsSync(approvalsPath) ? JSON.parse(readFileSync(approvalsPath, 'utf8')) : {};
let approvalsApplied = 0;
const rightsUpgrades = [];

function applyApprovals(records) {
  return records.map((record) => {
    const approval = approvals[record.id];
    if (!approval?.approved) return record;
    approvalsApplied += 1;
    const merged = { ...record, approval: { approved: true, approvedAt: approval.approvedAt ?? null, reviewer: approval.reviewer ?? null } };
    if (approval.fields && typeof approval.fields === 'object') Object.assign(merged, approval.fields);
    if (approval.rightsReview) {
      const review = approval.rightsReview;
      if (!RIGHTS_MODEL.canonicalStatuses.includes(review.status) || !review.evidenceUrl || !review.reviewer || !review.reviewedAt) {
        throw new Error(`Approval ${record.id} has an invalid rightsReview`);
      }
      merged.rights = { ...(record.rights ?? {}), status: review.status, review };
      rightsUpgrades.push({ id: record.id, status: review.status, evidenceUrl: review.evidenceUrl });
    }
    return merged;
  });
}

const finalContent = applyApprovals(content);
const finalPersonalities = applyApprovals(personalities);
const finalMediaAssets = applyApprovals(mediaAssets);

function rightsDistribution(records) {
  return records.reduce((acc, record) => {
    const status = record.rights?.status ?? 'unknown_no_permission_confirmed';
    acc[status] = (acc[status] ?? 0) + 1;
    return acc;
  }, {});
}

const failedDownloads = existsSync(join(PACK, 'MANIFEST', 'failed_downloads.csv'))
  ? parseCsv(readFileSync(join(PACK, 'MANIFEST', 'failed_downloads.csv'), 'utf8')).length
  : null;

const contentByType = content.reduce((acc, item) => {
  acc[item.contentType] = (acc[item.contentType] ?? 0) + 1;
  return acc;
}, {});

const summary = {
  researchDate: '2026-12-17',
  sourceFiles: Object.fromEntries(Object.entries(csvs).map(([name, value]) => [name, { rows: value.rows.length, sha256: value.sha256 }])),
  counts: {
    content: content.length,
    contentByType,
    personalities: personalities.length,
    channels: channels.length,
    mediaAssets: mediaAssets.length,
    mediaAssetsDownloaded: mediaAssets.filter((asset) => asset.downloadStatus === 'downloaded').length,
    mediaAssetsFailed: failedDownloads,
    sourcesAndRights: sourcesRights.length,
  },
  rights: {
    content: rightsDistribution(content),
    mediaAssets: rightsDistribution(mediaAssets),
    sourcesAndRights: rightsDistribution(sourcesRights.map((record) => ({ rights: { status: record.canonicalStatus } }))),
    assetsWithCommercialUseAllowed: mediaAssets.filter((asset) => asset.rights.commercialUseAllowed === true).length,
    embedEligible: content.filter((item) => Boolean(item.access.youtubeVideoId) && item.access.embedSupported === true && RIGHTS_MODEL.embedAllowedStatuses.includes(item.rights.status)).length,
    artworkPublishable: mediaAssets.filter((asset) => asset.rights.commercialUseAllowed === true && RIGHTS_MODEL.artworkAllowedStatuses.includes(asset.rights.status)).length,
  },
  validation: {
    invalidUrls,
    missingRequiredFields,
    duplicates,
    note: 'URLs are format-validated; network link checking is not performed in this import.',
  },
  approvals: { applied: approvalsApplied, rightsUpgrades },
  mediaAssets: {
    committedToGit: false,
    note: 'Binaries remain in the supplied ZIP under MEDIA_ASSETS; only the CSV/manifest metadata is committed.',
  },
};

const outputs = {
  'channels.json': channels,
  'personalities.json': finalPersonalities,
  'content.json': finalContent,
  'media-assets.json': finalMediaAssets,
  'sources-rights.json': sourcesRights,
  'summary.json': summary,
};

const changed = [];
for (const [name, value] of Object.entries(outputs)) {
  const path = join(OUT, name);
  const serialized = `${JSON.stringify(value, null, 2)}\n`;
  const previous = existsSync(path) ? readFileSync(path, 'utf8') : null;
  if (previous !== serialized) {
    writeFileSync(path, serialized);
    changed.push(name);
  }
}

const report = {
  importRun: 'zimflix-content-research-2026-12-17',
  idempotent: true,
  changed,
  summary,
};
writeFileSync(join(PACK, 'IMPORT_REPORT.json'), `${JSON.stringify(report, null, 2)}\n`);

console.log(JSON.stringify({
  ok: true,
  changed,
  counts: summary.counts,
  rights: summary.rights,
  invalidUrls: invalidUrls.length,
  missingRequiredFields: missingRequiredFields.length,
  approvalsApplied,
}, null, 2));
