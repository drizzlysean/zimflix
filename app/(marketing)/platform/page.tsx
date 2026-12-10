import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  GraduationCap,
  Headphones,
  Mic2,
  Play,
  ShoppingBag,
  Smartphone,
  Trophy,
  Users,
} from 'lucide-react';
import { BrandMark, FlagStripe } from '@/components/brand';
import { Badge, Eyebrow, InfoNotice, SectionHeading, StatusDot } from '@/components/ui';
import { destinations } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The platform',
  description:
    'The six-part Zimflix destination plan: Play, Shorts, Study, Music, Voices and Sports, plus the Market layer in development.',
};

const sections = [
  {
    id: 'play',
    icon: Clapperboard,
    eyebrow: 'Destination 01',
    title: 'Zimflix Play',
    tagline: 'Films, series and documentaries with a Zimbabwean centre of gravity.',
    planned: [
      'Feature films, series, documentary, comedy and short films.',
      'Curated collections by theme, region and creator.',
      'A player designed for captions, quality control and data saving.',
    ],
    notClaimed: 'No titles are streamable today. Catalogue acquisition and licensed media delivery are separate workstreams.',
    status: 'Catalogue in preparation',
  },
  {
    id: 'shorts',
    icon: Smartphone,
    eyebrow: 'Destination 02',
    title: 'Zimflix Shorts',
    tagline: 'Vertical stories built for a quick watch — and for creator discovery.',
    planned: [
      'Music clips, comedy bits, sport moments and creator updates in vertical format.',
      'Comment, like and save interactions designed for signed-in accounts.',
      'Safe previews and clear content guidelines before publishing opens.',
    ],
    notClaimed: 'Upload and publishing tools are not open. There is no endless feed of invented posts.',
    status: 'Creator tools in development',
  },
  {
    id: 'study',
    icon: GraduationCap,
    eyebrow: 'Destination 03',
    title: 'Zimflix Study',
    tagline: 'Structured lessons for ZIMSEC and Cambridge pathways.',
    planned: [
      'ZIMSEC O-Level and A-Level, Cambridge IGCSE, AS and A-Level frameworks.',
      'Lesson objectives, topic sequencing and revision resources.',
      'Educator profiles and quality review before publication.',
    ],
    notClaimed: 'No lesson content is available yet and no exam board has endorsed Zimflix Study.',
    status: 'Curriculum framework ready',
  },
  {
    id: 'music',
    icon: Headphones,
    eyebrow: 'Destination 04',
    title: 'Zimflix Music',
    tagline: 'Zimbabwean sound, organised with rights at the centre.',
    planned: [
      'Artist and album pages, tracks, playlists and music videos.',
      'Rights status visible on every track record before publication.',
      'Audio-first playback with data-saver preferences planned.',
    ],
    notClaimed: 'No music is licensed for playback through Zimflix yet. No artist names or track counts are fabricated.',
    status: 'Rights-based catalogue',
  },
  {
    id: 'voices',
    icon: Mic2,
    eyebrow: 'Destination 05',
    title: 'Zimflix Voices',
    tagline: 'Podcasts and long-form conversations from home and the diaspora.',
    planned: [
      'Podcast series, episode pages and audio playback.',
      'Categories for culture, business, society, faith and sport.',
      'Creator tools for episode metadata and publishing status.',
    ],
    notClaimed: 'No podcast catalogue is live. Audio playback requires cleared media and storage delivery.',
    status: 'Catalogue in preparation',
  },
  {
    id: 'sports',
    icon: Trophy,
    eyebrow: 'Destination 06',
    title: 'Zimflix Sports',
    tagline: 'Recorded moments, replay and analysis — not a live-rights claim.',
    planned: [
      'Highlights, match replays, interviews, analysis and sport documentaries.',
      'Rights status checked before a recorded event is published.',
      'Filters by discipline and event type.',
    ],
    notClaimed: 'No live sport is offered, no fixture list is invented and no territorial rights are claimed.',
    status: 'Recorded rights only',
  },
];

export default function PlatformPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>The platform</Eyebrow>
          <h1>
            Six destinations.
            <br />
            One <em>standard.</em>
          </h1>
          <p>
            Zimflix is planned as a connected Zimbabwean entertainment and learning service. The six-part ecosystem
            below is the product brief; the status labels are the honest state of delivery.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Pre-launch</Badge>
            <Badge tone="neutral">No paid plans live</Badge>
            <Badge tone="outline">No launch date announced</Badge>
          </div>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary" href="/discover">
              See what discovery means here <ArrowRight size={15} />
            </Link>
            <Link className="btn btn-secondary" href="/register">
              Create an account
            </Link>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="platform-anchor-nav" aria-label="Platform destinations">
            {destinations.map((destination) => {
              const Icon =
                {
                  play: Clapperboard,
                  shorts: Smartphone,
                  study: GraduationCap,
                  music: Headphones,
                  voices: Mic2,
                  sports: Trophy,
                  market: ShoppingBag,
                }[destination.id] ?? Play;
              return (
                <a key={destination.id} href={`#${destination.id}`} className="chip">
                  <Icon size={13} /> {destination.label.replace('Zimflix ', '')}
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {sections.map((section, index) => {
        const Icon = section.icon;
        return (
          <section
            key={section.id}
            id={section.id}
            className={`section ${index % 2 === 1 ? 'section-alt' : ''}`}
          >
            <div className="container">
              <div className={`platform-detail ${index % 2 === 1 ? 'platform-detail-reverse' : ''}`}>
                <div className="platform-detail-visual" aria-hidden="true">
                  <span className="platform-detail-icon">
                    <Icon size={30} />
                  </span>
                  <BrandMark size={120} />
                  <span className="platform-detail-index">0{index + 1}</span>
                  <FlagStripe className="platform-detail-flag" />
                </div>
                <div className="platform-detail-copy">
                  <Eyebrow>{section.eyebrow}</Eyebrow>
                  <h2>{section.title}</h2>
                  <p className="platform-tagline">{section.tagline}</p>
                  <ul className="check-list">
                    {section.planned.map((item) => (
                      <li key={item}>
                        <StatusDot tone="lime" /> {item}
                      </li>
                    ))}
                  </ul>
                  <InfoNotice title="Not claimed">{section.notClaimed}</InfoNotice>
                  <div className="platform-detail-meta">
                    <Badge tone="neutral">{section.status}</Badge>
                    <Link href="/pricing" className="text-link">
                      Pricing status <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <section id="market" className="section section-dark">
        <div className="container">
          <div className="platform-market">
            <div>
              <Eyebrow>Commerce layer · in development</Eyebrow>
              <h2>Zimflix Market</h2>
              <p>
                A future, verified route for local makers and sellers alongside the entertainment experience. It is
                deliberately separate from the six content destinations: catalogue, seller verification, payments and
                fulfilment must all be ready before checkout can exist.
              </p>
              <div className="platform-detail-meta">
                <Badge tone="gold">Seller programme in development</Badge>
                <Badge tone="outline">Checkout not live</Badge>
              </div>
            </div>
            <div className="market-layer-card">
              <ShoppingBag size={26} />
              <h3>What has to be true before opening</h3>
              <ol className="number-list">
                <li>Verified seller identity and clear product responsibility.</li>
                <li>Server-side payment handling with no keys in the browser.</li>
                <li>Delivery, returns and dispute routes documented per seller.</li>
                <li>Marketplace tax and consumer-law review for each operating market.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Technical direction"
            title="The experience layer is real. The services must catch up."
            description="A premium interface only becomes a streaming service when authentication, rights-cleared media delivery and operational tooling are connected. This build separates those layers deliberately."
          />
          <div className="status-table-wrap">
            <table className="status-table">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col">Interface</th>
                  <th scope="col">Service dependency</th>
                  <th scope="col">Current state</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Accounts and roles', 'Sign-up, sign-in, reset, settings', 'Live Supabase Auth + profile roles', 'Interface built; backend unavailable'],
                  ['Catalogue', 'Browse, search, title pages', 'Published catalogue records + RLS', 'Typed queries built; no database connection'],
                  ['Playback', 'HLS-ready video and audio players', 'Licensed media + CDN + signed delivery', 'Interfaces built; no media licensed'],
                  ['Study', 'Curriculum framework, lesson shell', 'Reviewed lesson content + media', 'Framework published; lessons unavailable'],
                  ['Creator tools', 'Studio shell and status views', 'Uploads, transcoding, moderation', 'Gated shell only'],
                  ['Market', 'Product, seller, cart states', 'Sellers, payments, fulfilment', 'Read-only intent; checkout disabled'],
                  ['Admin', 'Waitlist, moderation queues', 'Admin role or allowlist + server keys', 'Secured server-side; data service offline'],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td>{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="platform-disclaimer">
            <Users size={18} />
            <p>
              Nothing on this page is a commitment to a date, price, catalogue size, device list or territory. Zimflix is
              pre-launch; all availability claims will be updated only with verified information.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <div className="cta-band">
            <div>
              <Eyebrow>Stay close to the build</Eyebrow>
              <h2>Updates without the theatre.</h2>
              <p>Join the waitlist for launch information, or read the help centre for the current status of each feature.</p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/#waitlist">
                Join the waitlist <ArrowRight size={15} />
              </Link>
              <Link className="btn btn-secondary" href="/help">
                <BookOpen size={15} /> Help centre
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
