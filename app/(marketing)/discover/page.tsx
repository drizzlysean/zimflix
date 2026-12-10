import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Heart,
  Languages,
  ListFilter,
  Search,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { Badge, Eyebrow, InfoNotice, SectionHeading } from '@/components/ui';
import { FlagStripe } from '@/components/brand';

export const metadata: Metadata = {
  title: 'Discover',
  description:
    'How discovery will work on Zimflix: editorial curation, language-aware search and shelves built around Zimbabwean culture.',
};

const discoveryPillars = [
  {
    icon: Compass,
    title: 'Curated before it is crowded',
    body: 'A smaller, intentional catalogue with clear collections — not an infinite wall of algorithm filler. Editors and creators will give context to why a title belongs.',
  },
  {
    icon: Search,
    title: 'Search that understands the way we speak',
    body: 'Title, creator, subject and format search with language-aware matching. Shona and isiNdebele interface support begins with contextual greetings while full translation awaits native-speaker validation.',
  },
  {
    icon: ListFilter,
    title: 'Filters for real intents',
    body: 'Find a ZIMSEC lesson by subject, a short by mood, a track by genre or a replay by discipline. The catalogue structure exists in the proposed schema; records are not yet available.',
  },
  {
    icon: Heart,
    title: 'Your taste stays yours',
    body: 'Watchlist, history and continue-watching are tied to a real account with row-level security. No device is silently turned into a profile and no viewing history is fabricated.',
  },
  {
    icon: UserRound,
    title: 'Creators are first-class results',
    body: 'Creator profiles, follow relationships and published work are part of the search model — not an afterthought bolted onto title cards.',
  },
  {
    icon: Sparkles,
    title: 'Editorial, not invented',
    body: 'No fake ratings, review counts, viewer numbers, “trending” labels or testimonials are generated to make the catalogue look fuller than it is.',
  },
];

export default function DiscoverPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>Discover</Eyebrow>
          <h1>
            Discovery should feel like
            <br />
            <em>being understood.</em>
          </h1>
          <p>
            The Zimflix catalogue is being designed around context: where a story comes from, who made it, what language
            it speaks and what you came to do. This page explains the discovery model before the shelves are stocked.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Catalogue in preparation</Badge>
            <Badge tone="neutral">No viewer counts shown</Badge>
            <Badge tone="outline">No fake titles</Badge>
          </div>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary" href="/browse">
              Preview the browse shell <ArrowRight size={15} />
            </Link>
            <Link className="btn btn-secondary" href="/register">
              Create an account
            </Link>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <InfoNotice title="What you will see today">
            The browse, search, watch and library interfaces are built and connected to typed catalogue queries. The
            Supabase catalogue service is not currently reachable, so those pages show an honest unavailable state
            instead of mock films. When records are published, the same interfaces render them.
          </InfoNotice>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The discovery model"
            title="Six rules for a useful catalogue."
            description="These are product decisions, not slogans. They constrain what the interface is allowed to show."
          />
          <div className="discovery-grid">
            {discoveryPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article className="discovery-card" key={pillar.title}>
                  <span className="discovery-icon">
                    <Icon size={19} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="split-section">
            <div>
              <Eyebrow>Language and identity</Eyebrow>
              <h2>English is the default. Zimbabwean languages are not decoration.</h2>
              <p>
                The interface uses English by default, with contextual Shona and isiNdebele greetings as a first step.
                Full localisation requires careful translation and native-speaker validation; machine output will not be
                presented as a finished Zimbabwean language experience.
              </p>
              <div className="language-cards">
                <div>
                  <Languages size={17} />
                  <b>English</b>
                  <span>Default interface</span>
                </div>
                <div>
                  <Languages size={17} />
                  <b>chiShona</b>
                  <span>Contextual expressions</span>
                </div>
                <div>
                  <Languages size={17} />
                  <b>isiNdebele</b>
                  <span>Contextual expressions</span>
                </div>
              </div>
              <FlagStripe />
            </div>
            <div className="shelf-concepts">
              {[
                { eyebrow: 'Shelf concept', title: 'Made at home', note: 'Work produced in Zimbabwe, by Zimbabwean creators.' },
                { eyebrow: 'Shelf concept', title: 'Diaspora conversations', note: 'Voices and stories from Zimbabweans abroad.' },
                { eyebrow: 'Shelf concept', title: 'Study by exam', note: 'Lessons grouped by the qualification being prepared for.' },
              ].map((shelf) => (
                <div className="shelf-concept" key={shelf.title}>
                  <span>{shelf.eyebrow}</span>
                  <h3>{shelf.title}</h3>
                  <p>{shelf.note}</p>
                  <span className="shelf-status">
                    <span className="status-dot status-dot-yellow" /> Awaiting catalogue
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What comes next"
            title="The shelves open only when the records are real."
            description="Discovery depends on a functioning catalogue, rights-cleared media and real creator records. Those are the current blockers — not interface design."
          />
          <div className="cta-band">
            <div>
              <h2>Want to be told when the catalogue opens?</h2>
              <p>Join the launch list. No account or payment is created on this site today.</p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/#waitlist">
                Join the waitlist <ArrowRight size={15} />
              </Link>
              <Link className="btn btn-secondary" href="/help">
                <BookOpen size={15} /> Read the status
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
