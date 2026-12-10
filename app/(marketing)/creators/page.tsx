import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Brush,
  CircleDollarSign,
  ClipboardCheck,
  FileSignature,
  Film,
  LifeBuoy,
  LineChart,
  ScrollText,
  UploadCloud,
  Users,
} from 'lucide-react';
import { Badge, Eyebrow, InfoNotice, SectionHeading } from '@/components/ui';

export const metadata: Metadata = {
  title: 'For creators',
  description:
    'The planned Zimflix creator proposition: rights clarity, publishing controls, audience insight and a route to monetisation that is not live yet.',
};

const principles = [
  {
    icon: FileSignature,
    title: 'Rights stated up front',
    body: 'A creator should know what licence they are granting, for which territories and formats, before a file is uploaded. This requires legal review and is not final.',
  },
  {
    icon: ClipboardCheck,
    title: 'Status you can see',
    body: 'Draft, processing, published, unpublished and archived states are part of the proposed catalogue schema. No title silently disappears.',
  },
  {
    icon: LineChart,
    title: 'Insight without theatre',
    body: 'Audience data will be permissioned and real. We will not display invented view counts or engagement metrics to make the platform look busy.',
  },
  {
    icon: CircleDollarSign,
    title: 'No earnings promises',
    body: 'Monetisation, payouts and revenue shares are not live. No rates, projected earnings or payout dates are advertised before the model is agreed and implemented.',
  },
];

const process = [
  {
    title: 'Interest and eligibility',
    body: 'A creator registers interest, confirms identity and describes the work. Applications are reviewed manually; there is no automatic acceptance.',
  },
  {
    title: 'Rights and terms',
    body: 'Licence terms are agreed in writing, including territory, duration, exclusivity and takedown obligations.',
  },
  {
    title: 'Technical delivery',
    body: 'Files are uploaded to managed storage, transcoded to adaptive streams, captioned where required and checked before scheduling.',
  },
  {
    title: 'Publication and review',
    body: 'Published work can be reported by audiences. Moderation and takedown routes are documented and operated by the Zimflix team.',
  },
];

export default function CreatorsPage() {
  return (
    <>
      <section className="marketing-hero creator-hero">
        <div className="container">
          <Eyebrow>Zimflix for creators</Eyebrow>
          <h1>
            Your work.
            <br />
            Your terms. <em>On record.</em>
          </h1>
          <p>
            Zimflix is being designed as a credible home for Zimbabwean filmmakers, musicians, educators, podcasters,
            athletes and publishers — with rights clarity and honest reporting built into the workflow from the start.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Creator tools in development</Badge>
            <Badge tone="neutral">Applications not open</Badge>
            <Badge tone="outline">No payout promises</Badge>
          </div>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary" href="/contact">
              Register creator interest <ArrowRight size={15} />
            </Link>
            <Link className="btn btn-secondary" href="/content-guidelines">
              Read content guidelines
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The proposition"
            title="A platform built to keep the relationship fair."
            description="These are principles for the creator product. They are not a contract and they do not promise revenue."
          />
          <div className="principle-grid">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <article className="principle-card" key={principle.title}>
                  <Icon size={19} />
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="split-section">
            <div>
              <Eyebrow>The pipeline</Eyebrow>
              <h2>Submission, rights, processing, publication — in that order.</h2>
              <p>
                A working creator platform needs more than an upload button. The order below is the intended operating
                model; every stage requires review before the next.
              </p>
              <div className="creator-content-types">
                {[
                  { icon: Film, label: 'Film & series' },
                  { icon: Brush, label: 'Shorts & music videos' },
                  { icon: ScrollText, label: 'Educator lessons' },
                  { icon: Users, label: 'Podcasts & voices' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <span className="chip" key={item.label}>
                      <Icon size={13} /> {item.label}
                    </span>
                  );
                })}
              </div>
              <InfoNotice title="Applications are not open">
                The creator portal shows the intended interface and enforces role checks, but account applications,
                uploads and monetisation are unavailable. Register interest through the contact form; nothing is created
                automatically.
              </InfoNotice>
            </div>
            <ol className="process-list">
              {process.map((step, index) => (
                <li key={step.title}>
                  <span className="process-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Creator tools"
            title="What the studio is being designed to show."
            description="The creator area exists as a gated shell in this build. Every data surface requires a connected backend and a creator role."
          />
          <div className="feature-grid">
            {[
              {
                icon: UploadCloud,
                title: 'Upload and processing',
                body: 'Resumable uploads, transcode status and asset readiness. Requires managed storage and a video pipeline that is not configured.',
              },
              {
                icon: BadgeCheck,
                title: 'Publishing control',
                body: 'Draft, schedule and unpublish with server-side authorisation. Role and ownership checks are designed to be enforced by RLS, not hidden buttons.',
              },
              {
                icon: LineChart,
                title: 'Audience insight',
                body: 'Permissioned, real playback and completion data only. The dashboard will not invent reach or engagement.',
              },
              {
                icon: CircleDollarSign,
                title: 'Monetisation',
                body: 'Not implemented. Any future model must include written terms, tax handling, reconciliation and a payout route before launch.',
              },
              {
                icon: LifeBuoy,
                title: 'Support and disputes',
                body: 'A documented route for rights disputes, takedowns and creator support. See the copyright and takedown page for the current interim process.',
              },
              {
                icon: FileSignature,
                title: 'Records that last',
                body: 'Content status, rights state and publication timestamps are stored so decisions can be audited later.',
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <article className="feature-card" key={tool.title}>
                  <span className="feature-card-icon">
                    <Icon size={18} />
                  </span>
                  <h3>{tool.title}</h3>
                  <p>{tool.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight section-dark">
        <div className="container">
          <div className="cta-band">
            <div>
              <Eyebrow>Partner with Zimflix</Eyebrow>
              <h2>Start with a conversation, not an upload.</h2>
              <p>
                Tell us who you are, what you make and what rights you hold. A team member will follow up when the
                creator programme opens.
              </p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/contact">
                Register interest <ArrowRight size={15} />
              </Link>
              <Link className="btn btn-secondary" href="/copyright">
                Rights and takedown
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
