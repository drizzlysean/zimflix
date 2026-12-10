import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalDoc } from '@/components/legal';

export const metadata: Metadata = {
  title: 'Terms of use',
  description: 'Draft Zimflix terms of use for the pre-launch website and planned service.',
};

export default function TermsPage() {
  return (
    <LegalDoc
      slug="terms"
      title="Terms of use"
      summary="The rules for using this pre-launch website and the intended rules for the Zimflix service once it launches."
    >
      <h2>1. Status of these terms</h2>
      <p>
        These terms are a pre-launch draft. The Zimflix service is not yet available to the public: no subscription is
        sold, no catalogue is published and no app is distributed. By using this website you accept the current website
        terms below. Service terms will be replaced by a final, dated version before any account-based or paid service
        launches.
      </p>

      <h2>2. Who we are</h2>
      <p>
        “Zimflix” refers to the pre-launch project and website operated under that name. Formal company registration,
        address and representative details have not been published because they are not yet verified for publication.
        They will be added to this page before launch. Until then, contact is through the{' '}
        <Link href="/contact">contact form</Link>.
      </p>

      <h2>3. Using this website</h2>
      <p>You may use this website for lawful, personal and informational purposes. You must not:</p>
      <ul>
        <li>attempt to gain unauthorised access to any account, server, database or administrative area;</li>
        <li>probe, scan or test the security of the service except through a coordinated disclosure route;</li>
        <li>interfere with the availability of the site, including through automated load, scraping at scale or denial-of-service activity;</li>
        <li>submit unlawful, misleading, malicious or infringing content through any form;</li>
        <li>impersonate Zimflix, a creator, an educator or another person; or</li>
        <li>use the site to distribute malware, spam or fraudulent offers.</li>
      </ul>
      <p>
        We may restrict access where we reasonably believe these rules have been broken or where required to protect
        users, rights holders or the service.
      </p>

      <h2>4. Accounts and authentication</h2>
      <p>
        Account registration screens are present, but accounts are not generally available while the authentication
        service is unavailable. When accounts are enabled:
      </p>
      <ul>
        <li>you must provide accurate information and keep your credentials secure;</li>
        <li>you are responsible for activity under your account, subject to applicable law;</li>
        <li>we may require email verification and may suspend accounts that breach these terms; and</li>
        <li>role-based access (viewer, creator, moderator, admin) is enforced server-side and may not be inferred from the interface.</li>
      </ul>
      <p>
        We will not ask you for your password by email or direct message. If registration or sign-in cannot reach the
        identity service, the interface will report failure; no account should be assumed to exist.
      </p>

      <h2>5. Content, rights and availability</h2>
      <p>
        Film, series, shorts, music, podcasts, sports recordings, lessons and other material are protected by
        intellectual-property and related rights. Nothing on this website grants you a licence to download, re-upload,
        rebroadcast, publicly perform or commercially exploit any Zimflix or third-party work.
      </p>
      <p>
        Catalogue listings, thumbnails and descriptions are informational. A title shown in an interface is not a
        promise that it is licensed in your territory, that it will remain available, or that it can be played on a
        particular device. Playback is offered only where a rights-cleared asset exists and delivery is operational.
      </p>

      <h2>6. Zimflix Study</h2>
      <p>
        Study is intended as an independent learning aid. It is not endorsed by ZIMSEC, Cambridge International or any
        government, school or examination body. Lessons are not a substitute for official syllabi, teachers or
        examination regulations. We do not guarantee a grade, pass, admission or any specific educational outcome.
      </p>

      <h2>7. Creator and market features</h2>
      <p>
        Creator applications, uploads and publishing are not open. The creator area is a gated interface preview. No
        content licence is created by registering interest, and no upload is accepted through the public website.
      </p>
      <p>
        Zimflix Market is an exploratory commerce layer. No product is offered for sale by Zimflix, no checkout exists
        and no seller is represented as verified. Any future marketplace will require separate seller, payment,
        delivery, returns and consumer-protection terms.
      </p>

      <h2>8. Pricing, payments and refunds</h2>
      <p>
        No paid plan is live, no price is announced and no payment is collected. The waitlist is free. If you encounter
        anyone offering Zimflix access for payment, treat the offer as unauthorised and do not send money or card details.
        Future pricing, billing, cancellation and refund terms will be published before any payment is accepted.
      </p>

      <h2>9. Availability and changes</h2>
      <p>
        The website is provided on an “as available” basis during development. Content, features, routes and status
        labels may change without notice. We do not promise uninterrupted availability, error-free operation or that
        any planned feature will ship. We may suspend the site for maintenance, security or legal reasons.
      </p>

      <h2>10. Disclaimers and liability</h2>
      <p>
        To the maximum extent permitted by applicable law, the website is provided without warranties of any kind,
        express or implied, including fitness for a particular purpose, accuracy or non-infringement. Zimflix is not
        liable for indirect or consequential loss arising from use of this pre-launch website. Nothing in these terms
        excludes liability that cannot lawfully be excluded.
      </p>
      <p>
        Third-party links are provided for convenience. We do not control and are not responsible for third-party
        content, offers or security practices.
      </p>

      <h2>11. Reporting and takedown</h2>
      <p>
        Reports of infringing, harmful or unlawful material should follow the{' '}
        <Link href="/copyright">copyright and takedown process</Link> or the{' '}
        <Link href="/content-guidelines">content guidelines</Link>. We may remove or restrict material while a report is
        reviewed.
      </p>

      <h2>12. Governing law and contact</h2>
      <p>
        These draft terms are intended to be governed by the laws of Zimbabwe, with disputes subject to the competent
        courts of Zimbabwe, once finalised. That position requires legal review before launch. For questions about these
        terms, use the <Link href="/contact">contact form</Link> and select general or privacy.
      </p>
    </LegalDoc>
  );
}
