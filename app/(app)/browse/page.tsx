import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, Filter, Search } from 'lucide-react';
import { EmptyState, PageHeader, UnavailableNotice } from '@/components/ui';
import { PosterCard } from '@/components/media';
import { getViewer } from '@/lib/auth/viewer';
import { listContent } from '@/lib/data/catalogue';
import { contentKinds, statusLabels } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = { title: 'Browse' };

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; q?: string }>;
}) {
  const params = await searchParams;
  const kind = contentKinds.some((item) => item.value === params.kind) ? params.kind : 'all';
  const result = await listContent({ kind, query: params.q?.slice(0, 80) });
  const viewer = await getViewer();

  return (
    <div className="app-page">
      <PageHeader
        eyebrow="Browse"
        title="The catalogue, with its real status attached."
        description="Every title shown here is a published, rights-cleared catalogue record. When the catalogue service is unavailable, the page says so instead of filling the grid with placeholders."
        actions={
          <Link className="btn btn-secondary" href="/search">
            <Search size={15} /> Search catalogue
          </Link>
        }
      />

      <div className="filter-bar">
        <span className="filter-label">
          <Filter size={14} /> Format
        </span>
        <div className="filter-chips">
          {contentKinds.map((item) => (
            <Link
              key={item.value}
              href={item.value === 'all' ? '/browse' : `/browse?kind=${item.value}`}
              className={cn('chip', kind === item.value && 'chip-active')}
              aria-current={kind === item.value ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <span className="filter-result">{result.data.length} record{result.data.length === 1 ? '' : 's'}</span>
      </div>

      {result.unavailable && (
        <UnavailableNotice title="Catalogue service unavailable">
          {result.error ??
            'The catalogue database is not connected, so no published records can be read. Nothing has been fabricated for this page.'}
        </UnavailableNotice>
      )}

      {result.error && !result.unavailable && (
        <UnavailableNotice title="Catalogue query failed">
          {result.error} — this is a live query failure, not an empty catalogue.
        </UnavailableNotice>
      )}

      {result.data.length > 0 ? (
        <div className="poster-grid">
          {result.data.map((item) => (
            <PosterCard
              key={item.id}
              href={`/watch/${item.slug}`}
              title={item.title}
              subtitle={item.synopsis}
              image={item.poster_url}
              durationSeconds={item.duration_seconds}
              badge={item.is_featured ? 'Featured' : item.kind.replace('_', ' ')}
              meta={
                <>
                  {item.release_year && <span>{item.release_year}</span>}
                  {item.maturity_rating && <span>{item.maturity_rating}</span>}
                </>
              }
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Compass size={28} />}
          eyebrow={result.unavailable ? statusLabels.blocked : 'Catalogue empty'}
          title={result.unavailable ? 'Browse is ready. The catalogue is not.' : 'No published titles match this view.'}
          description={
            result.unavailable
              ? 'The browse interface, filters and title routing are implemented. They require published catalogue rows and licensed poster artwork before anything can be shown.'
              : 'Once the catalogue team publishes a title in this format, it will appear here. Try a different format or clear the filter.'
          }
          action={
            <Link className="btn btn-primary" href="/search">
              Search instead <ArrowRight size={14} />
            </Link>
          }
          secondaryAction={
            <Link className="btn btn-secondary" href="/platform">
              Platform status
            </Link>
          }
        />
      )}

      {!viewer.configured && (
        <p className="app-footnote">
          Browse is available as a read-only setup preview. Sign-in and personalised lists require the authentication
          project to be connected.
        </p>
      )}
    </div>
  );
}
