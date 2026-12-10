import type { Metadata } from 'next';
import Link from 'next/link';
import { Building2, FileText, Landmark, Mail, Newspaper, ShieldQuestion } from 'lucide-react';
import { Badge, Eyebrow, InfoNotice, SectionHeading } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Press & investors',
  description:
    'Verified Zimflix press and investor information. No funding, revenue, user or partner claims are published pre-launch.',
};

export default function PressPage() {
  return (
    <>
      <section className="marketing-hero">
        <div className="container">
          <Eyebrow>Press & investors</Eyebrow>
          <h1>
            The record,
            <br />
            without the <em>spin.</em>
          </h1>
          <p>
            Zimflix is pre-launch. This page states what can be verified today and deliberately omits the metrics,
            funding claims and partner logos that are often invented for a launch website.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="gold">Pre-launch</Badge>
            <Badge tone="neutral">No metrics published</Badge>
            <Badge tone="outline">No investor deck on this site</Badge>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="press-grid">
            <div>
              <Eyebrow>What we can confirm</Eyebrow>
              <h2>A Zimbabwe-first entertainment and learning platform in development.</h2>
              <ul className="check-list">
                <li>The website and application shell are being built now.</li>
                <li>The planned destinations are Play, Shorts, Study, Music, Voices and Sports, with Market in development.</li>
                <li>No catalogue is live, no app is published, no price is set and no launch date is announced.</li>
                <li>Existing waitlist data is being preserved; the admin interface is protected server-side.</li>
                <li>Brand assets are the approved Zimflix v1.3 set, including the protected gold Bird playmark.</li>
              </ul>
              <InfoNotice title="Do not attribute invented figures">
                We have not published user numbers, registered-user counts, revenue, funding, valuation, catalogue size,
                telecom partnerships, zero-rating deals or launch dates. Any such figure attributed to Zimflix should be
                verified with the team directly.
              </InfoNotice>
            </div>
            <div className="press-facts">
              <article>
                <Building2 size={19} />
                <h3>Company information</h3>
                <p>Formal company registration and leadership details will be published when verified. They are not asserted here.</p>
              </article>
              <article>
                <Landmark size={19} />
                <h3>Investment status</h3>
                <p>No funding round, investor or valuation is announced. This page is not an offer of securities.</p>
              </article>
              <article>
                <Newspaper size={19} />
                <h3>Media assets</h3>
                <p>Approved logos and the open-graph card are available on request. Do not redraw the Bird mark or alter the flag-striped play symbol.</p>
              </article>
              <article>
                <ShieldQuestion size={19} />
                <h3>Fact checking</h3>
                <p>Use the contact form with the press topic. Include your publication, deadline and the exact claim you are checking.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="Media enquiries"
            title="Ask before publishing."
            description="We would rather correct a claim before it is published than issue a correction afterwards."
          />
          <div className="cta-band">
            <div>
              <h2>Press and investor contact</h2>
              <p>No press email address is published while the support operation is being configured. Use the contact form and select press or investor.</p>
            </div>
            <div className="cta-band-actions">
              <Link className="btn btn-primary" href="/contact">
                <Mail size={15} /> Contact the team
              </Link>
              <Link className="btn btn-secondary" href="/about">
                <FileText size={15} /> About Zimflix
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <p className="page-footnote">
            This page is informational only. It is not a prospectus, financial promotion, offer to sell securities or
            solicitation of investment. Any future investment process will be conducted separately and with appropriate
            professional advice. <Link href="/terms">Read the terms</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
