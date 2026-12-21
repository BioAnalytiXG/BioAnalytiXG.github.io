import { Breadcrumbs } from "@/components/structured-data";
import { LegalPage, LegalSection, Callout } from "@/components/editorial/legal";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("privacy");
export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs trail={[["Privacy policy", "/privacy-policy"]]} />
      <LegalPage
        title="Privacy Policy"
        updated="December 22, 2026"
        subhead="Learn how we collect, use, and protect your data as we build Orasis AI."
      >
        <Callout title="Development phase notice">
          <p>
            BioAnalytiX is currently under development. This privacy policy
            outlines our commitment to data protection and our intended
            practices. As we progress toward launch and obtain necessary
            certifications, this policy will be updated accordingly.
          </p>
        </Callout>

        <LegalSection id="overview" title="Overview">
          <p>
            BioAnalytiX (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;) is developing <strong>Orasis AI</strong> to
            support radiologists reviewing non-contrast head CT scans. While
            Orasis AI is in development, we are committed to the highest
            standards of data protection and privacy from the outset.
          </p>
          <p>
            This Privacy Policy explains our intended practices for collecting,
            using, and protecting information as our products mature. We are
            working toward compliance with:
          </p>
          <ul>
            <li>
              General Data Protection Regulation (GDPR) &mdash; in progress
            </li>
            <li>
              Health Insurance Portability and Accountability Act (HIPAA), for
              healthcare data via Orasis AI &mdash; planned
            </li>
            <li>
              Other applicable healthcare and privacy regulations &mdash; under
              review
            </li>
          </ul>
          <Callout title="Current status">
            <p>
              Our products are in development and limited release: Orasis AI is
              in closed beta using only anonymized or synthetic medical images.
              Participation is voluntary and consent-based. We do not process
              real patient data, and we are not yet a commercial service.
            </p>
          </Callout>
        </LegalSection>

        <LegalSection
          id="data-collection"
          title="Information we currently collect"
        >
          <h3>Pilot &amp; beta participant data</h3>
          <p>During our development, beta, and pilot phases, we collect:</p>
          <ul>
            <li>
              <strong>Participant information:</strong> name, email, and role or
              institution (if applicable)
            </li>
            <li>
              <strong>Orasis AI test data:</strong> sample medical images
              (anonymized or synthetic only)
            </li>
            <li>
              <strong>Feedback:</strong> bug reports, feature suggestions, and
              user-experience feedback
            </li>
            <li>
              <strong>Usage analytics:</strong> how participants interact with
              our products
            </li>
          </ul>

          <h3>Website visitor information</h3>
          <ul>
            <li>
              <strong>Contact forms:</strong> information you provide when
              contacting us
            </li>
            <li>
              <strong>Basic analytics:</strong> page views and browser type,
              only with your permission
            </li>
          </ul>

          <h3>Future data collection (planned)</h3>
          <p>
            As our products mature, we intend to process the data below. This
            will only occur after obtaining the necessary approvals and
            implementing all required security measures.
          </p>
          <ul>
            <li>
              <strong>Medical images (Orasis AI):</strong> CT scans, MRI images,
              and X-rays (with proper authorization)
            </li>
            <li>
              <strong>Healthcare-professional accounts:</strong> credentials and
              contact details
            </li>
            <li>
              <strong>Diagnostic data:</strong> AI-generated analysis and
              reports
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="cookies" title="Cookies and tracking">
          <p>
            BioAnalytiX controls how this website uses cookies. You can use
            the site without analytics. We do not use advertising cookies.
          </p>
          <h3>Your choice</h3>
          <p>
            We save your choice and the date in your browser’s local storage
            under <code>ba-cookie-consent</code>. This lets us remember either
            answer for six months. When that period ends, or if you clear your
            site data, we ask again before enabling analytics.
          </p>
          <h3>Optional Google Analytics cookies</h3>
          <p>
            If you accept, Google Analytics receives information about pages
            visited, referral sources, browser and device type, site performance
            and actions such as form submissions. We use this information to
            understand how people find and use the website. Google Analytics
            sets two cookies on our domain.
          </p>
          <ul>
            <li>
              <code>_ga</code> helps distinguish one browser from another.
            </li>
            <li>
              <code>_ga_J5QG3LXERQ</code> keeps track of which visits and
              actions belong to the same session.
            </li>
          </ul>
          <p>
            Both cookies expire within six months of your decision. Your
            browser may remove them sooner. Visiting the site
            again does not renew your permission.
          </p>
          <h3>Changing your choice</h3>
          <p>
            Open <strong>Cookie settings</strong> in the footer at any time.
            Choose <strong>Decline</strong> to stop analytics and remove the
            analytics cookies across open tabs in this browser. This does
            not erase data already collected. If you accept again, analytics
            may resume on the next page load.
          </p>
        </LegalSection>

        <LegalSection id="data-use" title="How we use your information">
          <h3>Current use (development phase)</h3>
          <ul>
            <li>
              <strong>Platform development:</strong> improving our AI algorithms
              and user interface
            </li>
            <li>
              <strong>Beta testing:</strong> evaluating functionality and
              gathering feedback
            </li>
            <li>
              <strong>Communication:</strong> sending progress updates to
              interested parties
            </li>
            <li>
              <strong>Research:</strong> understanding user needs and market
              requirements
            </li>
          </ul>

          <h3>Future use (when operational)</h3>
          <p>As our products launch, we plan to use data to:</p>
          <ul>
            <li>
              Process medical images and generate diagnostic reports (Orasis AI)
            </li>
            <li>Improve AI accuracy through anonymized, aggregated data</li>
            <li>Provide customer support and platform maintenance</li>
            <li>Comply with legal and regulatory requirements</li>
          </ul>

          <h3>What we will never do</h3>
          <ul>
            <li>Sell personal, health, or education data to third parties</li>
            <li>Use health or education data for advertising purposes</li>
            <li>Share identifiable information without explicit consent</li>
            <li>
              Process real patient data before obtaining proper certifications
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="data-protection" title="Data protection & security">
          <h3>Current security measures</h3>
          <p>
            Even in our development phase, we implement security best practices:
          </p>
          <ul>
            <li>
              <strong>Encryption:</strong> SSL/TLS for all data transmission
            </li>
            <li>
              <strong>Access control:</strong> access limited to the development
              team only
            </li>
            <li>
              <strong>Secure development:</strong> following secure coding
              practices
            </li>
            <li>
              <strong>Regular updates:</strong> keeping all systems and
              dependencies current
            </li>
          </ul>

          <h3>Planned security enhancements</h3>
          <p>Before processing any real medical data, we will implement:</p>
          <ul>
            <li>End-to-end encryption for all medical images</li>
            <li>HIPAA-compliant infrastructure (pending certification)</li>
            <li>Multi-factor authentication for all users</li>
            <li>Regular third-party security audits</li>
            <li>24/7 security monitoring and incident response</li>
          </ul>

          <Callout title="Security commitment">
            <p>
              We are committed to achieving the highest security standards
              before handling any real patient data. Our platform will not be
              available for clinical use until all necessary security measures
              and certifications are in place.
            </p>
          </Callout>
        </LegalSection>

        <LegalSection
          id="compliance"
          title="Planned compliance & certifications"
        >
          <p>
            As a company under development, we are actively working toward GDPR
            compliance, HIPAA readiness, medical-device regulations in our
            target markets, and relevant ISO standards. Our compliance roadmap
            targets full GDPR compliance before any EU launch, HIPAA
            certification before any US launch, and CE marking under the Medical
            Device Regulation as we mature the platform.
          </p>
          <Callout title="Important notice">
            <p>
              BioAnalytiX is not yet certified as a medical device. Our platform
              is currently for research and development purposes only and should
              not be used for clinical decision-making.
            </p>
          </Callout>
        </LegalSection>

        <LegalSection id="rights" title="Your rights">
          <h3>Current rights (participants &amp; visitors)</h3>
          <p>
            As a beta or pilot participant, or a website visitor, you have the
            right to:
          </p>
          <ul>
            <li>Access any personal information we hold about you</li>
            <li>Request correction of inaccurate information</li>
            <li>Withdraw from a beta or pilot at any time</li>
            <li>Request deletion of your data</li>
            <li>Opt out of communications</li>
          </ul>

          <h3>Future rights (when operational)</h3>
          <p>
            Once fully operational, we will ensure all users have rights under
            applicable laws, including GDPR rights for EU users (access,
            rectification, erasure, restriction, portability, and objection) and
            HIPAA rights for US healthcare (access to health information,
            amendments to records, an accounting of disclosures, and
            restrictions on uses).
          </p>
        </LegalSection>

        <LegalSection id="beta-testing" title="Pilot &amp; beta program data">
          <p>For our beta and pilot programs:</p>
          <ul>
            <li>
              <strong>Voluntary participation:</strong> all testing and pilots
              are voluntary
            </li>
            <li>
              <strong>Orasis AI:</strong> we use only anonymized or synthetic
              medical images &mdash; never real patient data
            </li>
            <li>
              <strong>Confidentiality:</strong> unreleased features are
              confidential
            </li>
          </ul>
          <Callout title="Participant consent">
            <p>
              All participants provide explicit consent before joining a beta or
              pilot. You may withdraw at any time by contacting us.
            </p>
          </Callout>
        </LegalSection>

        <LegalSection id="data-retention" title="Data retention">
          <p>
            We retain data only as long as needed for its purpose. Beta tester
            information is kept until the end of the beta plus six months for
            program management; test images are kept until the end of
            development for algorithm training; anonymized feedback may be
            retained indefinitely for product improvement; and website inquiries
            are kept for up to two years for business development.
          </p>
        </LegalSection>

        <LegalSection id="international" title="International data">
          <p>As we develop our platform:</p>
          <ul>
            <li>Our development team is based in Greece (EU)</li>
            <li>We use cloud services that may process data internationally</li>
            <li>
              We will implement appropriate safeguards before any commercial
              launch
            </li>
            <li>
              Beta testers will be informed of any international transfers
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="updates" title="Updates to this policy">
          <p>This Privacy Policy will be updated as we:</p>
          <ul>
            <li>Progress through development phases</li>
            <li>Obtain necessary certifications</li>
            <li>Expand our services</li>
            <li>Respond to legal requirements</li>
          </ul>
          <p>
            We will notify all registered users and beta testers of significant
            changes via email.
          </p>
        </LegalSection>

        <LegalSection id="contact" title="Contact us">
          <p>
            For privacy questions or to exercise your rights, email us at{" "}
            <a href="mailto:info@bioanalytix.info">info@bioanalytix.info</a>. We
            aim to respond within 72 hours. Our team is based in Greece (EU).
          </p>
        </LegalSection>
      </LegalPage>
    </>
  );
}
