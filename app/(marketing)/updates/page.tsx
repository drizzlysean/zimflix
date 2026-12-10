import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Construction, GitCommitHorizontal, ShieldCheck } from 'lucide-react';
import { Badge, Eyebrow } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Updates',
  description: 'Truthful Zimflix pre-launch and build updates. No invented product releases or launch dates.',
};

const updates = [
  {
    id: 'zimflix-web-shell',
    date: '10 December 2026',
    type: 'Build',
    title: 'Zimflix web shell rebuild in progress',
    body:
      'The launch site and app shell are being rebuilt around approved Zimflix v1.3 branding. Public pages, app routes, auth screens, empty states, player interfaces and protected creator/admin shells are present; live services require configuration.',
    items: [
      'Play, Shorts, Study, Music, Voices, Sports and Market destinations added.',
      'Theme follows System by default with Light/Dark override; contextual Shona and isiNdebele greetings are pending full native-speaker validation.',
      'No catalogue, users, content, metrics, prices or launch dates are invented.',
    ],
  },
  {
    id: 'auth-and-data',
    date: '10 December 2026',
    type: 'Development',
    title: 'Real auth and typed data paths',
    body:
      'Registration, login, reset, verification callback, profile/preferences/library actions and server-side creator/admin checks are wired to Supabase interfaces. Successful writes require the connected project and relevant migration.',
    items: [
      'Creator role checks protect creator routes.',
      'Admin checks protect the dashboard and CSV export.',
      'Waitlist admin reads use a server-only client only after admin verification.',
    ],
  },
  {
    id: 'database-proposal',
    date: '10 December 2026',
    type: 'Plan',
    title: 'Additive platform migration proposed',
    body:
      'A version-controlled SQL migration proposal covers the planned core tables and row-level security. It is not applied to any production project and no destructive database changes are included.',
    items: [
      'Existing waitlist schema, rows and RLS are preserved.',
      'Database access remains unavailable until a project is restored and the proposal is reviewed and applied.',
      'Application code has honest unavailable states when tables or services are absent.',
    ],
  },
  {
    id: 'platform-scope',
    date: 'Pre-launch',
    type: 'Scope',
    title: 'What is deliberately not live',
    body:
      'Streaming rights, licensed media, creator uploads, checkout, virtual gifts, rewards, creator payouts, full translation, app releases and community moderation are not claimed as available.',
    items: [
      'Media player support does not equal a playable stream.',
      'Market checkout is explicitly disabled.',
      'No subscription, pricing or telecom data-deal announcement has been made.',
    ],
  },
];

export default function UpdatesPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>Updates</Eyebrow>
          <h1>
            Build notes,
            <br />
            not launch <em>theatre.</em>
          </h1>
          <p>
            This page records verified progress in this pre-launch build. It does not claim public launch, external
            funding, partnerships or user adoption. No release date has been announced.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Pre-launch</Badge>
            <Badge tone="neutral">No paid plans live</Badge>
            <Badge tone="outline">No invented metrics</Badge>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="updates-list">
            {updates.map((update) => (
              <article className="update-card" id={update.id} key={update.id}>
                <div className="update-meta">
                  <span className="update-date">{update.date}</span>
                  <Badge tone={update.type === 'Build' ? 'green' : update.type === 'Plan' ? 'gold' : 'neutral'}>
                    {update.type}
                  </Badge>
                </div>
                <div className="update-copy">
                  <h2>{update.title}</h2>
                  <p className="update-lede">{update.body}</p>
                  <ul className="check-list">
                    {update.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="update-next">
            <Construction size={22} />
            <div>
              <h2>Follow the record</h2>
              <p>
                Confirmed product announcements will be added only when verified. Until then, use the{' '}
                <Link href="/faq">FAQ</Link>, <Link href="/platform">platform overview</Link> or{' '}
                <Link href="/contact">contact form</Link>.
              </p>
            </div>
            <Link className="btn btn-primary btn-sm" href="/faq">
              Read FAQ <ArrowRight size={13} />
            </Link>
          </div>

          <p className="updates-note">
            <ShieldCheck size={15} /> This page is not an investor claim, a marketing press release or a promise that
            unapplied migrations or external services are already operating.
          </p>
          <p className="updates-note">
            <GitCommitHorizontal size={15} /> Build work in progress · Local checks run before any change is handed over.
          </p>
        </div>
      </section>
    </>
  );
}
