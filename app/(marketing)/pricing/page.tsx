import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  CircleHelp,
  CreditCard,
  Lock,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Eyebrow, InfoNotice, SectionHeading } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Pricing status',
  description:
    'Zimflix has no live paid plans, prices or checkout. This page documents exactly what is and is not available.',
};

export default function PricingPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>Pricing status</Eyebrow>
          <h1>
            No price
            <br />
            is being <em>announced.</em>
          </h1>
          <p>
            Zimflix is pre-launch. There is no subscription to buy, no free trial to activate, no advertised price, no
            payment page and no revenue being collected. Any pricing you see elsewhere should be treated as unverified.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="red">No paid plans live</Badge>
            <Badge tone="neutral">No checkout</Badge>
            <Badge tone="outline">No launch date</Badge>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pricing-status-hero">
            <div className="pricing-status-icon">
              <CreditCard size={30} />
            </div>
            <div>
              <h2>What happens if you try to pay today?</h2>
              <p>
                Nothing. This site has no payment integration, no card fields and no subscription endpoint. The waitlist
                only stores an email address and optional interest so the team can share verified launch information.
              </p>
            </div>
            <Badge tone="gold">Waitlist is free</Badge>
          </div>

          <div className="status-table-wrap">
            <table className="status-table">
              <thead>
                <tr>
                  <th scope="col">Question</th>
                  <th scope="col">Current answer</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Is there a Zimflix subscription today?', 'No. No plan is purchasable and no account is billed.'],
                  ['How much will Zimflix cost?', 'Not announced. No price, tier or bundle has been approved for publication.'],
                  ['Will there be a free tier?', 'Not confirmed. We will not promise free access before the model exists.'],
                  ['Is there an advert-supported plan?', 'Not confirmed. Advertising, sponsorship and product placement require separate agreements.'],
                  ['Can I pay with mobile money or card?', 'No payment method is live. No payment details should be sent to anyone claiming to sell Zimflix access.'],
                  ['Will Study cost extra?', 'Not decided or announced. Any education pricing will be published with the wider plan.'],
                  ['What about creator payouts?', 'Not live. No revenue share, payout rate or earnings promise is in force.'],
                  ['How do I get launch information?', 'Join the waitlist, or check this page and the help centre for verified updates.'],
                ].map(([question, answer]) => (
                  <tr key={question}>
                    <td>{question}</td>
                    <td>{answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <InfoNotice title="Protect yourself from fake Zimflix offers">
            Zimflix will not ask for payment through a direct message, social-media comment or unofficial link while the
            service is pre-launch. If you are approached by someone selling Zimflix access, do not send money or card
            details. Report it through the contact form and choose the privacy or general topic.
          </InfoNotice>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="When pricing exists"
            title="Four things will be true before a price appears."
            description="Publishing a price is an operational commitment, not a marketing decoration."
          />
          <div className="step-grid">
            {[
              {
                icon: Receipt,
                title: 'The service is defined',
                body: 'Catalogue scope, territories, device support and fair-use terms must be known before a plan can be priced.',
              },
              {
                icon: ShieldCheck,
                title: 'Payments are secure',
                body: 'A licensed payment provider, server-side key handling and tested reconciliation must be in place.',
              },
              {
                icon: Lock,
                title: 'Rights are cleared',
                body: 'A subscription cannot be sold on the promise of content that is not licensed for the territory.',
              },
              {
                icon: BadgeCheck,
                title: 'Consumer terms are reviewed',
                body: 'Cancellation, refunds, billing disputes and tax treatment need published terms and legal review.',
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="step-card" key={item.title}>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <Icon size={20} />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <Eyebrow>Questions</Eyebrow>
              <h2>Need the current status in writing?</h2>
              <p>Read the help centre or ask the team directly. We will not confirm a price or date that has not been approved.</p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/help">
                <CircleHelp size={15} /> Help centre
              </Link>
              <Link className="btn btn-secondary" href="/contact">
                Contact <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
