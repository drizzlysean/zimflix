import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Clapperboard,
  FileVideo,
  LibraryBig,
  Lock,
  Megaphone,
  Sparkles,
} from 'lucide-react';
import { EmptyState, InfoNotice, PageHeader, UnavailableNotice } from '@/components/ui';
import { requireCreatorViewer } from '@/lib/auth/viewer';
import { getStudioContent, summariseStudio } from '@/lib/data/studio';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Creator studio' };

const notEnabled = [
  { icon: FileVideo, title: 'Uploads and processing', body: 'No video, audio or image uploads. Storage, transcoding, moderation and licensing checks are required first.' },
  { icon: BarChart3, title: 'Audience analytics', body: 'No viewer, retention, geography or engagement metrics are fabricated.' },
  { icon: Megaphone, title: 'Marketing tools', body: 'No promoted content, paid placements, shared audiences or broadcasts.' },
];

export default async function CreatorPage() {
  const viewer = await requireCreatorViewer();

  if (!viewer) {
    return (
      <div className="app-page creator-page">
        <PageHeader
          eyebrow="Creator studio"
          title="Make, review and publish with rights clarity."
          description="The studio shell is built, but publishing is not live. No upload slot, fake audience or payout screen will pretend the backend exists."
        />
        <div className="studio-status-banner">
          <Lock size={18} />
          <p>
            <strong>Setup preview.</strong> Connect Supabase to verify an account, then grant creator or administrator
            role server-side. Creator routes are not opened to anonymous visitors.
          </p>
        </div>
        <CreatorPlan />
      </div>
    );
  }

  if (!viewer.user) {
    return (
      <div className="app-page creator-page">
        <PageHeader eyebrow="Creator studio" title="Creator access" description="Sign in to check your creator status." />
      </div>
    );
  }

  if (!viewer.isCreator) {
    return (
      <div className="app-page creator-page">
        <PageHeader
          eyebrow="Creator studio"
          title="Creator programme not open."
          description="Your account is signed in, but it does not have creator or administrator role. Access is checked server-side on every request."
        />
        <EmptyState
          icon={<Lock size={28} />}
          eyebrow="Role required"
          title="Creator studio is role-gated."
          description="No content can be uploaded or edited without the creator role. There is no public application form claiming otherwise. Use contact for a creator enquiry; approval is not automatic."
          action={
            <Link className="btn btn-primary" href="/contact">
              Contact the team <ArrowRight size={14} />
            </Link>
          }
          secondaryAction={
            <Link className="btn btn-secondary" href="/home">
              Return home
            </Link>
          }
        />
        <CreatorPlan />
      </div>
    );
  }

  const studio = await getStudioContent(viewer.user.id);
  const stats = summariseStudio(studio.data);
  const profileUsername = viewer.profile?.username ?? null;

  return (
    <div className="app-page creator-page">
      <PageHeader
        eyebrow="Creator studio"
        title={viewer.profile?.full_name ? `${viewer.profile.full_name}’s studio` : 'Creator studio'}
        description="Review catalogue records linked to your account. Publishing, uploads, processing, analytics and payouts are not enabled in this build."
        actions={
          profileUsername ? (
            <Link className="btn btn-secondary" href={`/profile/${profileUsername}`}>
              <BadgeCheck size={15} /> Public profile
            </Link>
          ) : undefined
        }
      />

      <InfoNotice title="Studio shell, not a publishing pipeline">
        Role checks are real; upload and publishing actions are not rendered because no storage, transcoding, moderation
        or rights workflow is operational. Records shown here, if any, come directly from your account.
      </InfoNotice>

      {studio.unavailable && (
        <UnavailableNotice title="Studio content unavailable">
          {studio.error ?? 'Your content records could not be read. No empty state here means no content exists.'}
        </UnavailableNotice>
      )}
      {studio.error && !studio.unavailable && (
        <UnavailableNotice title="Studio query failed">
          {studio.error} — this is a live read failure, not an empty studio.
        </UnavailableNotice>
      )}

      <section className="studio-stat-grid" aria-label="Studio content summary">
        <article>
          <span>Total records</span>
          <strong>{stats.total}</strong>
          <small>{studio.unavailable ? 'Unavailable, not zero' : 'Linked to your account'}</small>
        </article>
        <article>
          <span>Published</span>
          <strong>{stats.published}</strong>
          <small>Published catalogue records</small>
        </article>
        <article>
          <span>Drafts</span>
          <strong>{stats.drafts}</strong>
          <small>Draft rows, not uploads</small>
        </article>
        <article>
          <span>Processing</span>
          <strong>{stats.processing}</strong>
          <small>No processing pipeline active</small>
        </article>
      </section>

      <section className="settings-panel studio-content-panel">
        <div className="settings-panel-head">
          <div>
            <span className="eyebrow">Catalogue</span>
            <h2>Your records</h2>
            <p>Showing up to 100 records linked to your creator account.</p>
          </div>
          <Clapperboard size={20} />
        </div>

        {studio.data.length > 0 ? (
          <div className="admin-table-wrap">
            <table className="admin-table studio-table">
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Format</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col">Public</th>
                </tr>
              </thead>
              <tbody>
                {studio.data.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.title}</strong>
                      {item.synopsis && <small>{item.synopsis}</small>}
                    </td>
                    <td>{item.kind.replace('_', ' ')}</td>
                    <td>
                      <span className={`status-pill status-${item.status}`}>{item.status}</span>
                    </td>
                    <td>{formatDate(item.updated_at, true)}</td>
                    <td>
                      {item.status === 'published' ? (
                        <Link className="text-link" href={`/watch/${item.slug}`}>
                          Open watch page <ArrowRight size={12} />
                        </Link>
                      ) : (
                        <span className="muted">Not published</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          !studio.unavailable && (
            <EmptyState
              icon={<LibraryBig size={28} />}
              eyebrow="No records"
              title="Your studio has no catalogue records."
              description="This is an empty query result, not a hidden upload. Records can only arrive through a reviewed backend workflow."
              action={
                <Link className="btn btn-secondary" href="/contact">
                  Contact the team
                </Link>
              }
            />
          )
        )}
      </section>

      <CreatorPlan />
    </div>
  );
}

function CreatorPlan() {
  return (
    <div className="app-info-grid studio-not-enabled">
      {notEnabled.map((item) => {
        const Icon = item.icon;
        return (
          <article key={item.title}>
            <Icon size={18} />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        );
      })}
      <article>
        <Sparkles size={18} />
        <h3>What happens when opened</h3>
        <p>
          Uploads will require explicit rights clearance, content review, secure object storage, processing, moderation,
          audience rules and revocation. Nothing in this shell bypasses those checks.
        </p>
      </article>
      <article>
        <BookOpen size={18} />
        <h3>Creator guidance</h3>
        <p>
          Read the <Link href="/content-guidelines">content guidelines</Link>, <Link href="/copyright">copyright process</Link>{' '}
          and <Link href="/terms">terms</Link> before any future submission.
        </p>
      </article>
    </div>
  );
}
