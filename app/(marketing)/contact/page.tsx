import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock3, Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { Badge, Eyebrow, InfoNotice } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact the Zimflix team about launch interest, rights, creator programmes, market sellers, press or privacy.',
};

export default function ContactPage() {
  return (
    <>
      <section className="marketing-hero contact-hero">
        <div className="container">
          <Eyebrow>Contact</Eyebrow>
          <h1>
            Start a conversation
            <br />
            with the <em>team.</em>
          </h1>
          <p>
            Use this form for launch, rights, creator, study, market, press or privacy enquiries. Messages are stored for
            follow-up only when the Zimflix contact inbox is connected; no instant response is promised.
          </p>
          <div className="marketing-hero-meta">
            <Badge tone="neutral">Pre-launch team</Badge>
            <Badge tone="outline">No phone line published</Badge>
            <Badge tone="outline">No paid support</Badge>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-form-card">
              <div className="contact-form-head">
                <MessageSquare size={19} />
                <div>
                  <h2>Send a message</h2>
                  <p>Fields marked by the browser as required must be completed.</p>
                </div>
              </div>
              <ContactForm />
            </div>
            <aside className="contact-aside">
              <div className="contact-info-card">
                <Mail size={18} />
                <h3>Email</h3>
                <p>
                  No public support mailbox is published while the support operation is being set up. Until it is, this
                  form is the documented route. Do not send to addresses found in third-party listings.
                </p>
              </div>
              <div className="contact-info-card">
                <Clock3 size={18} />
                <h3>Response times</h3>
                <p>No service-level or response-time commitment is in force during pre-launch.</p>
              </div>
              <div className="contact-info-card">
                <MapPin size={18} />
                <h3>Location</h3>
                <p>Zimflix is being built with a Zimbabwe-first focus. No public office address is claimed.</p>
              </div>
              <div className="contact-info-card">
                <ShieldCheck size={18} />
                <h3>Rights and takedown</h3>
                <p>
                  For content notices, read the <Link href="/copyright">copyright and takedown process</Link> first. It
                  explains what information to include.
                </p>
              </div>
              <InfoNotice title="Urgent security issue">
                If you believe you have found a security vulnerability, do not post details publicly or send secrets.
                Use the contact form with the privacy topic and request a secure follow-up route.
              </InfoNotice>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
