import { Breadcrumbs } from "@/components/structured-data";
import { LegalPage, LegalSection, Callout } from "@/components/editorial/legal";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("terms");
export default function TermsConditionsPage() {
  return (
    <>
      <Breadcrumbs trail={[["Terms and conditions", "/terms-conditions"]]} />
      <LegalPage
        title="Terms & Conditions"
        subhead="Please read these terms carefully before using Orasis AI or joining a beta or pilot program."
      >
        <Callout title="Development phase notice">
          <p>
            BioAnalytiX products are in development and limited release. Orasis
            AI is not certified as a medical device and is not approved for
            clinical use. These terms apply to our beta, pilot, and development
            activities.
          </p>
        </Callout>

        <LegalSection id="acceptance" title="Acceptance of terms">
          <p>
            By accessing Orasis AI or participating in our beta or pilot
            programs (the &ldquo;Service&rdquo;), you acknowledge that:
          </p>
          <ul>
            <li>
              You have read and understood these Terms and Conditions (the
              &ldquo;Terms&rdquo;)
            </li>
            <li>
              You understand our products are under development and that Orasis
              AI is not certified for clinical use
            </li>
            <li>You agree to be bound by these Terms</li>
            <li>
              You are participating voluntarily in testing, pilot, and
              development activities
            </li>
          </ul>
          <p>
            If you disagree with any part of these Terms, you must not access or
            use the Service.
          </p>
          <Callout title="Who can use the Service">
            <p>Currently, access is limited to:</p>
            <ul>
              <li>Approved beta and pilot participants</li>
              <li>Development team members</li>
              <li>Academic and research partners</li>
              <li>
                Healthcare professionals evaluating Orasis AI (non-clinical use
                only)
              </li>
            </ul>
          </Callout>
        </LegalSection>

        <LegalSection
          id="development-status"
          title="Development status & limitations"
        >
          <Callout title="Critical warning: Orasis AI is not a certified medical device">
            <ul>
              <li>
                The platform is for research and development purposes only
              </li>
              <li>Not approved by the FDA, CE, or any regulatory body</li>
              <li>Not intended for clinical decision-making</li>
              <li>Not suitable for patient diagnosis or treatment</li>
              <li>Results are experimental and should not be relied upon</li>
            </ul>
          </Callout>
          <h3>Current platform status</h3>
          <ul>
            <li>
              <strong>Development phase:</strong> pre-certification beta testing
            </li>
            <li>
              <strong>Regulatory status:</strong> no medical-device
              certifications
            </li>
            <li>
              <strong>Intended use:</strong> testing, feedback, and development
              only
            </li>
            <li>
              <strong>Data processing:</strong> test data and anonymized samples
              only
            </li>
          </ul>
          <h3>Future plans</h3>
          <p>We are working toward:</p>
          <ul>
            <li>HIPAA compliance for US healthcare markets</li>
            <li>CE marking under the Medical Device Regulation (MDR)</li>
            <li>FDA clearance consideration</li>
            <li>ISO certifications for quality management</li>
          </ul>
        </LegalSection>

        <LegalSection id="beta" title="Beta &amp; pilot program terms">
          <h3>Nature of the service</h3>
          <p>
            By participating in our beta or pilot programs, you understand and
            accept that the Service is experimental and may contain bugs or
            errors, that features may change or be removed without notice, that
            the Service may experience downtime or data loss, and that all
            results are for testing and learning purposes only.
          </p>
          <h3>Participant responsibilities</h3>
          <ul>
            <li>
              <strong>Orasis AI:</strong> use only anonymized or synthetic data
              &mdash; never upload real patient data or identifiable health
              information
            </li>
            <li>Provide constructive feedback through designated channels</li>
            <li>Report bugs, errors, and security concerns promptly</li>
            <li>Maintain confidentiality about unreleased features</li>
          </ul>
          <Callout title="Prohibited uses">
            <p>Participants must not:</p>
            <ul>
              <li>Use Orasis AI for actual patient diagnosis or treatment</li>
              <li>Make clinical decisions based on Orasis AI output</li>
              <li>Represent Orasis AI as a certified medical device</li>
              <li>Charge others for access to the Service</li>
            </ul>
          </Callout>
        </LegalSection>

        <LegalSection id="disclaimer" title="Disclaimers & warnings">
          <Callout title="Not medical advice">
            <p>
              Orasis AI does not provide medical advice. All content, including
              AI-generated analysis, is for informational and testing purposes
              only. Always seek the advice of qualified healthcare providers for
              medical decisions.
            </p>
          </Callout>
          <h3>No warranties</h3>
          <p>
            The Service is provided &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; without any warranties, including warranties of
            accuracy, reliability, or completeness of results; fitness for any
            particular purpose; merchantability or non-infringement; or
            uninterrupted, error-free operation.
          </p>
          <h3>Technology limitations</h3>
          <ul>
            <li>
              AI technology has inherent limitations and may produce errors
            </li>
            <li>
              Results may vary significantly from final product performance
            </li>
            <li>The platform requires stable internet connectivity</li>
            <li>Compatibility with all systems is not guaranteed</li>
          </ul>
        </LegalSection>

        <LegalSection id="usage" title="Acceptable use policy">
          <h3>Permitted uses</h3>
          <p>You may use the Service only for:</p>
          <ul>
            <li>Testing and evaluating platform functionality</li>
            <li>Providing feedback on the user experience</li>
            <li>Academic research (with proper approval)</li>
            <li>Learning about AI in medical imaging</li>
            <li>
              Demonstration purposes (clearly marked as a development version)
            </li>
          </ul>
          <h3>Prohibited activities</h3>
          <ul>
            <li>Uploading real patient data or PHI to Orasis AI</li>
            <li>Using Orasis AI for clinical diagnosis</li>
            <li>Attempting to reverse engineer our algorithms</li>
            <li>Sharing login credentials or creating unauthorized accounts</li>
            <li>Introducing malicious code or attempting system breaches</li>
            <li>
              Misrepresenting the Service&rsquo;s capabilities or regulatory
              status
            </li>
            <li>Violating any applicable laws or regulations</li>
          </ul>
          <h3>Account security</h3>
          <p>
            You are responsible for maintaining the confidentiality of your
            credentials, all activities under your account, notifying us
            immediately of unauthorized access, and using strong, unique
            passwords.
          </p>
        </LegalSection>

        <LegalSection
          id="intellectual-property"
          title="Intellectual property rights"
        >
          <h3>Our intellectual property</h3>
          <p>
            All rights in the Service are owned by BioAnalytiX, including our AI
            algorithms and models, software code and architecture,
            user-interface and experience design, documentation and training
            materials, and trademarks, logos, and branding.
          </p>
          <h3>Beta tester contributions</h3>
          <p>
            By providing feedback, suggestions, or ideas, you grant us a
            perpetual, worldwide, royalty-free license to use your
            contributions, waive any claims to compensation or attribution, and
            represent that your contributions are original.
          </p>
          <h3>Test data</h3>
          <ul>
            <li>You retain ownership of your original data</li>
            <li>You grant us a license to process it for testing purposes</li>
            <li>You confirm it contains no real patient information</li>
            <li>We may use anonymized insights to improve our algorithms</li>
          </ul>
        </LegalSection>

        <LegalSection id="liability" title="Limitation of liability">
          <Callout title="No liability for medical outcomes">
            <p>
              Under no circumstances shall BioAnalytiX be liable for any medical
              outcomes, misdiagnosis, or health-related damages arising from use
              of our development products.
            </p>
          </Callout>
          <p>
            To the maximum extent permitted by law, BioAnalytiX shall not be
            liable for any indirect, incidental, special, or consequential
            damages; loss of profits, data, or business opportunities; personal
            injury or property damage; errors or inaccuracies in the Service;
            unauthorized access or data breaches despite security measures; or
            service interruptions and system failures.
          </p>
          <h3>Indemnification</h3>
          <p>
            You agree to indemnify and hold harmless BioAnalytiX from claims
            arising from your use or misuse of the Service, violation of these
            Terms, use of the Service for clinical purposes, upload of real
            patient data, or any breach of applicable laws or regulations.
          </p>
          <h3>Total liability cap</h3>
          <p>
            Our total liability shall not exceed the amount you have paid us
            (currently $0 for beta and pilot participants) in the twelve months
            preceding any claim.
          </p>
        </LegalSection>

        <LegalSection id="privacy" title="Privacy and data protection">
          <p>
            We are committed to protecting your data. Please see our{" "}
            <a href="/privacy-policy">Privacy Policy</a> for detailed
            information. We implement security best practices even during
            development, keep beta tester data separate from any future clinical
            data, and do not sell or share personal information. We are working
            toward GDPR compliance for EU users, HIPAA readiness for US
            healthcare, and international data-protection standards.
          </p>
          <Callout title="Current limitations">
            <p>
              As we are not yet certified, we cannot guarantee full regulatory
              compliance. Do not upload sensitive personal or health
              information.
            </p>
          </Callout>
        </LegalSection>

        <LegalSection id="termination" title="Termination">
          <h3>Your right to terminate</h3>
          <p>
            You may stop using the Service at any time by contacting us to close
            your beta or pilot account, uninstalling any test or pilot
            applications, and requesting deletion of your data.
          </p>
          <h3>Our right to terminate</h3>
          <p>
            We may terminate your access if you violate these Terms, upload real
            patient data, attempt unauthorized access, misuse the platform, or
            remain inactive for extended periods.
          </p>
          <h3>Effect of termination</h3>
          <ul>
            <li>Your access will be revoked immediately</li>
            <li>Test data may be deleted or anonymized</li>
            <li>Confidentiality obligations survive termination</li>
            <li>
              You must cease representing any association with BioAnalytiX
            </li>
          </ul>
        </LegalSection>

        <LegalSection id="general" title="General provisions">
          <h3>Governing law</h3>
          <p>
            These Terms are governed by the laws of Greece and the European
            Union, without regard to conflict-of-law principles.
          </p>
          <h3>Changes to terms</h3>
          <p>
            We may update these Terms as we develop the platform. We will notify
            beta testers of material changes via email.
          </p>
          <h3>Severability</h3>
          <p>
            If any provision is found unenforceable, the remaining provisions
            continue in effect.
          </p>
          <h3>No waiver</h3>
          <p>
            Our failure to enforce any right or provision is not a waiver of
            that right.
          </p>
          <h3>Entire agreement</h3>
          <p>
            These Terms constitute the entire agreement between you and
            BioAnalytiX regarding the Service.
          </p>
        </LegalSection>

        <Callout title="Your agreement">
          <p>
            By using the BioAnalytiX development platform or participating in
            our beta program, you acknowledge that you have read, understood,
            and agree to these Terms and Conditions. Remember: this platform is
            not approved for clinical use.
          </p>
        </Callout>

        <LegalSection id="contact" title="Contact information">
          <p>
            For questions about these Terms or our beta and pilot programs,
            email us at{" "}
            <a href="mailto:info@bioanalytix.info">info@bioanalytix.info</a>.
            Our team is based in Greece (EU).
          </p>
        </LegalSection>
      </LegalPage>
    </>
  );
}
