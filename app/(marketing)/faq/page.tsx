import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';
import { Eyebrow } from '@/components/ui';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about Zimflix: launch, accounts, playback, Study, creators, Market, rights, language and privacy.',
};

const groups = [
  {
    id: 'launch',
    title: 'Launch and access',
    items: [
      {
        q: 'Is Zimflix available to watch?',
        a: 'No. Zimflix is pre-launch. There is no published licensed catalogue, no ready streaming asset and no app-store release. Built interfaces show real empty or unavailable states when no data or media exists.',
      },
      {
        q: 'When will Zimflix launch?',
        a: 'No launch date is announced. A date would require a connected catalogue, cleared rights, tested delivery, verification, support and any required legal or commercial readiness. Joining a waitlist is not a promise of access on a date.',
      },
      {
        q: 'What can I use today?',
        a: 'You can read the public pages, read the terms and privacy notices, join the waitlist when the database is connected, set device theme and language, and explore truthful empty states inside the app shell. Playback, purchases and uploads are not live.',
      },
      {
        q: 'Is there a Zimflix app?',
        a: 'No mobile, television or desktop app has been published. The web app is the current development surface. Treat any third-party download claiming to be Zimflix as unverified.',
      },
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts and privacy',
    items: [
      {
        q: 'Can I create an account?',
        a: 'The registration and verification flows are implemented against Supabase Auth, but successful registration depends on the project being connected and email delivery being configured. The interface reports errors instead of simulating a verified account.',
      },
      {
        q: 'What happens to my data?',
        a: 'Waitlist signups are restricted for insertion and readable by administrators only. Application profiles, preferences, library and notification data are planned per-user tables with row-level security. Device preferences are stored in your browser. Read the privacy notice for current details.',
      },
      {
        q: 'What is a creator or admin role?',
        a: 'Creator studio requires a server-checked creator or administrator role. Admin requires app_metadata role “admin” or a server-only email allowlist entry. Public claims, hidden navigation or browser-stored flags grant no access.',
      },
      {
        q: 'Which languages are supported?',
        a: 'English is the default. Shona (chiShona) and isiNdebele currently provide contextual greetings and selected interface notes. Full translation and native-speaker validation are still pending; machine translation is not being presented as finished.',
      },
    ],
  },
  {
    id: 'play',
    title: 'Play, Shorts, Music, Voices and Sports',
    items: [
      {
        q: 'Why are no titles shown?',
        a: 'Browse, search, Shorts, Music, Voices and Sports query real published catalogue records. When none exist — or the database cannot be reached — pages say so instead of injecting samples.',
      },
      {
        q: 'What player features are included?',
        a: 'A player interface includes playback, seeking, volume, speed, captions when tracks exist, quality for HLS when levels are provided, fullscreen, picture-in-picture and clear errors. It only attaches a source when a ready, licensed asset URL exists.',
      },
      {
        q: 'Will Shorts recommend content?',
        a: 'Shorts lists published short records when available. Full-screen recommendation feeds and autoplay are not enabled without content, testing and appropriate content rules. No likes, comments or shares are shown as real unless the backend action succeeds.',
      },
      {
        q: 'Does Sports include live sport?',
        a: 'No live rights are claimed. The current scope is recorded highlights, replays, interviews, analysis and documentaries with cleared rights. No fixtures, scores or live streams are invented.',
      },
    ],
  },
  {
    id: 'study',
    title: 'Zimflix Study',
    items: [
      {
        q: 'Which syllabuses are planned?',
        a: 'ZIMSEC O-Level and A-Level plus Cambridge IGCSE, AS Level and A Level. Lesson fields support topic, objectives, resources and references. Actual published coverage depends on reviewed, accurate content.',
      },
      {
        q: 'Is Zimflix Study endorsed by ZIMSEC or Cambridge?',
        a: 'No. Zimflix is independent. No endorsement, accreditation, examination guarantee or institutional admission claim is made. Check your official syllabus and school requirements.',
      },
      {
        q: 'Why are lessons unavailable?',
        a: 'Lesson pages render only published records. If no lesson exists, no objective, video or answer key is invented. Reviewed video, notes, resources and corrections require curriculum editors.',
      },
    ],
  },
  {
    id: 'creators',
    title: 'Creators, rights and Market',
    items: [
      {
        q: 'Can creators upload content?',
        a: 'Not in this build. Creator pages are role-gated and display real records only if present. No upload button is rendered because secure object storage, transcoding, rights checks, moderation and takedown workflow are not operational.',
      },
      {
        q: 'What are the content rules?',
        a: 'Read the content guidelines and copyright process. Content requires the relevant rights, accurate credit, permitted territory, age suitability and no prohibited harmful, illegal, infringing or misleading material.',
      },
      {
        q: 'Is Zimflix Market checkout live?',
        a: 'No. Market screens are read-only. Checkout, payments, cart processing, stock fulfilment, delivery, seller verification, disputes and payouts are not implemented. Prices on any record are not an offer.',
      },
      {
        q: 'Are there rewards, gifts, ads or creator payouts?',
        a: 'No. Virtual gifts, rewards, paid placements, creator payouts, monetisation, pricing or telecom data deals are not live and are not promised.',
      },
    ],
  },
  {
    id: 'help',
    title: 'Troubleshooting',
    items: [
      {
        q: 'What does “setup preview” mean?',
        a: 'It means the frontend shell can render without backend environment variables. Catalogue, profile and library screens remain empty, and write actions return explicit errors. Nothing is labelled as a real user, title or result.',
      },
      {
        q: 'What does “service unavailable” mean?',
        a: 'The relevant Supabase, auth, catalogue or media request could not complete, or required configuration is absent. It is different from an actually empty published catalogue.',
      },
      {
        q: 'How do I report a problem or rights concern?',
        a: 'Use the contact form. For copyright claims, begin with “TAKEDOWN” and follow the copyright process. Security concerns can use the contact form’s security topic; no unmonitored email address is invented.',
      },
      {
        q: 'How do I reset appearance settings?',
        a: 'Open Settings → Preferences and choose Reset device. This restores System theme, English, default playback preferences and clears recent searches in this browser.',
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>FAQ</Eyebrow>
          <h1>
            Answers without
            <br />
            imaginary <em>details.</em>
          </h1>
          <p>
            Zimflix is pre-launch. These answers separate what the website and app shell can do today from what still
            requires accounts, database tables, licensed content, legal checks or external services.
          </p>
          <div className="marketing-hero-actions">
            <Link className="btn btn-primary" href="/help">
              Open help centre <ArrowRight size={15} />
            </Link>
            <Link className="btn btn-secondary" href="/contact">
              Contact the team
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <nav className="filter-chips faq-index" aria-label="FAQ categories">
            {groups.map((group) => (
              <a key={group.id} className="chip" href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
          </nav>

          <div className="faq-groups">
            {groups.map((group) => (
              <section className="faq-group" id={group.id} key={group.id}>
                <h2>{group.title}</h2>
                <div className="faq-list">
                  {group.items.map((item) => (
                    <details key={item.q}>
                      <summary>{item.q}</summary>
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="faq-footer-cta">
            <span className="faq-footer-icon">
              <HelpCircle size={22} />
            </span>
            <div>
              <h2>Still need a straight answer?</h2>
              <p>
                Use the contact form with a clear subject and, for Study, the qualification and syllabus version. We
                cannot confirm claims about launch, rights, pricing or features not documented here.
              </p>
              <div className="inline-links">
                <Link className="btn btn-primary btn-sm" href="/contact">
                  Contact <ArrowRight size={13} />
                </Link>
                <Link className="btn btn-secondary btn-sm" href="/updates">
                  <BookOpen size={13} /> Build updates
                </Link>
                <Link className="btn btn-ghost btn-sm" href="/privacy">
                  <ShieldCheck size={13} /> Privacy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
