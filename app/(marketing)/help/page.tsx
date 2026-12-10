import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CreditCard,
  GraduationCap,
  LifeBuoy,
  LockKeyhole,
  PlayCircle,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { Eyebrow } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Help centre',
  description:
    'Current Zimflix status, account, catalogue, Study, creator and privacy answers. Pre-launch information, honestly stated.',
};

const faqs = [
  {
    group: 'Launch and access',
    items: [
      {
        q: 'Is Zimflix available to watch today?',
        a: 'No. Zimflix is pre-launch. No catalogue is published, no playback service is live and no app is available for download. The interfaces on this site demonstrate the intended experience and show unavailable states where real data or media is missing.',
      },
      {
        q: 'When will Zimflix launch?',
        a: 'No launch date has been announced. We will publish a date only when catalogue, rights, payments (if any), support and delivery are ready. Joining the waitlist does not guarantee access on a specific date.',
      },
      {
        q: 'Is there a Zimflix app on Google Play or the App Store?',
        a: 'No. No Zimflix mobile or television app has been published by us. Treat any listing or download claiming to be Zimflix as unverified and do not enter account or payment details.',
      },
      {
        q: 'Can I create an account now?',
        a: 'The registration and sign-in screens are built, but the Zimflix authentication backend is currently unavailable. If registration cannot reach the identity service, you will see an explicit error instead of a fake success message. No account is created in that case.',
      },
    ],
  },
  {
    group: 'Catalogue and playback',
    items: [
      {
        q: 'Why do browse and search pages show empty states?',
        a: 'Those pages read from the Zimflix catalogue service. Until it is connected and records are published, there is nothing real to show. We do not invent titles, ratings, viewer counts or “trending” labels to fill the page.',
      },
      {
        q: 'Why does the player say no licensed media is attached?',
        a: 'A player interface is not the same as a licensed stream. When a title has no rights-cleared, processed media asset, the player shows an unavailable state rather than a static image pretending to be video.',
      },
      {
        q: 'Will Zimflix offer live sport?',
        a: 'The current plan describes recorded highlights, replays, interviews, analysis and documentaries only. No live rights are claimed and no fixture list is published.',
      },
    ],
  },
  {
    group: 'Study',
    items: [
      {
        q: 'Which qualifications is Study for?',
        a: 'The framework covers ZIMSEC O-Level and A-Level, plus Cambridge IGCSE, AS Level and A Level. Zimflix Study is independent and is not endorsed by ZIMSEC or Cambridge International. Lesson content is not published yet.',
      },
      {
        q: 'Does Study guarantee a grade or exam pass?',
        a: 'No. Study is intended as a learning aid. It does not guarantee results, accreditation or admission to any institution.',
      },
    ],
  },
  {
    group: 'Creators, rights and privacy',
    items: [
      {
        q: 'Can I upload content?',
        a: 'Not yet. Creator applications, uploads, processing and publishing are not open. The creator area is role-gated and will remain unavailable without a connected storage and processing pipeline.',
      },
      {
        q: 'How do I report stolen content or request a takedown?',
        a: 'Use the copyright and takedown page for the current process. Provide the work, the claimed URL or title, your contact details and a good-faith statement. Do not send identity documents through the public contact form.',
      },
      {
        q: 'How is my email used if I join the waitlist?',
        a: 'The email is stored to manage launch interest and optional topic interest. We do not ask for payment details. Email delivery depends on the messaging service being configured. See the privacy notice for rights and retention information.',
      },
      {
        q: 'Are Shona and isiNdebele fully supported?',
        a: 'English is the default interface. Shona and isiNdebele currently provide contextual greetings and interface notes. Full translation is pending native-speaker validation. Machine translation will not be presented as a finished localisation.',
      },
    ],
  },
];

const helpCards = [
  { icon: PlayCircle, title: 'Catalogue and playback', body: 'Empty states, media rights and player availability.', href: '#catalogue-and-playback' },
  { icon: GraduationCap, title: 'Zimflix Study', body: 'Pathways, lesson status and academic independence.', href: '#study' },
  { icon: UserRound, title: 'Accounts', body: 'Registration, verification and the current backend state.', href: '#launch-and-access' },
  { icon: CreditCard, title: 'Pricing', body: 'No live plans, no checkout and no price announcements.', href: '/pricing' },
  { icon: ShieldCheck, title: 'Privacy and safety', body: 'Data, cookies, reporting and takedown routes.', href: '/privacy' },
  { icon: LockKeyhole, title: 'Security', body: 'How admin access and server keys are handled.', href: '/privacy#security' },
];

export default function HelpPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>Help centre</Eyebrow>
          <h1>
            Straight answers
            <br />
            about a platform <em>in progress.</em>
          </h1>
          <p>
            This help centre reflects the current pre-launch state. If something is not connected, it says so. If a
            date or price is not confirmed, it is not published here.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="help-grid">
            {helpCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link className="help-card" key={card.title} href={card.href}>
                  <Icon size={19} />
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container help-layout">
          <aside className="help-aside">
            <span className="eyebrow">Contents</span>
            <nav aria-label="Help sections">
              {faqs.map((group) => (
                <a key={group.group} href={`#${group.group.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                  {group.group}
                </a>
              ))}
            </nav>
            <div className="help-aside-card">
              <LifeBuoy size={19} />
              <h3>Still stuck?</h3>
              <p>Send a message through the contact form. Delivery depends on the support inbox being configured.</p>
              <Link className="btn btn-secondary btn-sm btn-block" href="/contact">
                Contact support <ArrowRight size={13} />
              </Link>
            </div>
          </aside>
          <div className="help-content">
            {faqs.map((group) => (
              <section
                key={group.group}
                id={group.group.toLowerCase().replace(/[^a-z]+/g, '-')}
                className="help-group"
              >
                <h2>{group.group}</h2>
                <div className="faq-list">
                  {group.items.map((item) => (
                    <details key={item.q}>
                      <summary>{item.q}</summary>
                      <div className="faq-answer">{item.a}</div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
            <div className="help-final">
              <BookOpen size={20} />
              <div>
                <h3>Read the launch status</h3>
                <p>
                  For pricing, platform availability and feature status, use the pricing status and platform pages.
                  They are updated as the project progresses.
                </p>
                <div className="inline-links">
                  <Link className="text-link" href="/pricing">
                    Pricing status <ArrowRight size={13} />
                  </Link>
                  <Link className="text-link" href="/platform">
                    Platform status <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
