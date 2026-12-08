import { Link } from 'react-router-dom'
import LegalLayout from '../components/LegalLayout'
import type { LegalSection } from '../components/LegalLayout'
import { LEGAL } from '../utils/legal'

const sections: LegalSection[] = [
  {
    id: 'acceptance',
    title: 'About these terms',
    body: (
      <>
        <p>
          These Terms &amp; Conditions (“Terms”) are an agreement between you and <strong>{LEGAL.entity}</strong>,
          which operates as BlueDot Foundation (“BlueDot”, “we”, “us”). They govern your use of the{' '}
          <strong>{LEGAL.appName}</strong> mobile app and the website {LEGAL.website} (together, the “Services”).
        </p>
        <p>
          By creating an account or using the Services, you agree to these Terms and to our{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the Services.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility',
    title: 'Who can use the app',
    body: (
      <p>
        You must be at least 13 years old. If you are under 18, you may use the Services only with the consent and
        supervision of a parent or legal guardian, who accepts these Terms on your behalf and is responsible for your
        use. Donations must be made by an adult or with a parent’s or guardian’s approval.
      </p>
    ),
  },
  {
    id: 'account',
    title: 'Your account',
    body: (
      <ul>
        <li>You sign in with your mobile number and a one-time password (OTP). Keep your phone and OTPs secure, and do not share them.</li>
        <li>Give accurate information, especially your name and PAN for tax receipts. Receipts are issued from the details you provide.</li>
        <li>You are responsible for activity on your account. Tell us promptly if you suspect misuse.</li>
        <li>
          You can delete your account at any time from Profile → Settings → Delete Account. See our{' '}
          <Link to="/privacy-policy#delete-account">Privacy Policy</Link> for what is deleted and what we keep.
        </li>
      </ul>
    ),
  },
  {
    id: 'donations',
    title: 'Donations and 80G receipts',
    body: (
      <>
        <ul>
          <li>Donations are voluntary contributions to BlueDot’s charitable work. They are not payments for goods or services.</li>
          <li>Payments are processed by our payment partner, Cashfree Payments, and are also subject to its terms. We do not store your card, UPI or bank credentials.</li>
          <li>
            Donations are generally <strong>non-refundable</strong>. If you were charged twice, charged the wrong
            amount, or charged without authorisation, email{' '}
            <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a> with the payment reference. We will
            refund verified errors to the original payment method.
          </li>
          <li>
            80G receipts are issued only for eligible donations made with a valid PAN. Whether you can claim a tax
            deduction depends on Indian tax law and your own situation. We do not give tax advice.
          </li>
          <li>We use donations for our environmental programmes. We may move funds between projects to where they are most needed, unless a campaign states otherwise.</li>
          <li>We report donations to the Income Tax Department as the law requires.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'volunteering',
    title: 'Volunteering and events',
    body: (
      <ul>
        <li>Volunteering is voluntary and unpaid. It does not create any employment relationship with BlueDot.</li>
        <li>
          Field activities such as plantation drives, lake clean-ups and wildlife programmes carry natural risks. You
          take part at your own risk. Follow the instructions of event coordinators and look after your own health and
          safety.
        </li>
        <li>Event check-in and check-out use your location to confirm attendance. Faking your location, or checking in for someone else, may lead to cancelled hours and certificates and suspension of your account.</li>
        <li>Volunteer certificates reflect verified hours only. We may cancel a certificate that was issued in error or obtained by misuse.</li>
      </ul>
    ),
  },
  {
    id: 'trees',
    title: 'Trees, photos and plant identification',
    body: (
      <ul>
        <li>Trees you tag and sites you suggest become part of BlueDot’s project records.</li>
        <li>Species identification uses automated (AI) tools. Results may be wrong, so use them for general information only.</li>
        <li>Allotted or sponsored trees are planted and cared for on a best-effort basis. Natural causes may affect individual trees. In that case, we may replace them or count them differently.</li>
      </ul>
    ),
  },
  {
    id: 'content',
    title: 'Content you share',
    body: (
      <>
        <p>
          You keep ownership of the photos and other content you upload. You give BlueDot a non-exclusive,
          royalty-free, worldwide licence to use, store, display and reproduce that content to run the Services and to
          report on and promote our environmental work. We will not use your profile photo in promotional material
          without asking you.
        </p>
        <p>You confirm that you have the right to share the content and that it does not include other people’s personal information without their consent.</p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>upload false, misleading, offensive or unlawful content;</li>
          <li>manipulate points, badges, leaderboards, referrals or attendance;</li>
          <li>impersonate others or use another person’s mobile number or PAN;</li>
          <li>interfere with, reverse-engineer, scrape or overload the Services;</li>
          <li>use the Services for anything illegal or for fraud, including money laundering.</li>
        </ul>
        <p>We may remove content, or suspend or close accounts, that break these rules.</p>
      </>
    ),
  },
  {
    id: 'ip',
    title: 'Our content',
    body: (
      <p>
        The BlueDot name and logos, the app, the website and their content (except content uploaded by users) belong
        to BlueDot or its licensors. You may use them only to use the Services in the normal way.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-party services',
    body: (
      <p>
        The Services rely on third-party providers, such as payment, SMS, maps and cloud services, which are listed
        in our <Link to="/privacy-policy">Privacy Policy</Link>. We are not responsible for their services or
        websites, which have their own terms.
      </p>
    ),
  },
  {
    id: 'disclaimer',
    title: 'Disclaimers and limitation of liability',
    body: (
      <>
        <p>
          The Services are provided “as is” and “as available”. We work to keep them accurate and running, but we do
          not guarantee that they will be uninterrupted or error-free. Impact figures (such as trees planted or carbon
          estimates) are good-faith estimates.
        </p>
        <p>
          To the extent the law allows, BlueDot is not liable for indirect or consequential losses arising from your
          use of the Services. Our total liability for any claim is limited to the amount you paid us in the 12 months
          before the claim, or ₹1,000 if you paid nothing. Nothing in these Terms limits liability that cannot be
          limited by law.
        </p>
      </>
    ),
  },
  {
    id: 'indemnity',
    title: 'Indemnity',
    body: (
      <p>
        You agree to compensate BlueDot for losses caused by your breach of these Terms, your misuse of the Services,
        or content you upload that violates someone else’s rights.
      </p>
    ),
  },
  {
    id: 'termination',
    title: 'Suspension and termination',
    body: (
      <p>
        You may stop using the Services and delete your account at any time. We may suspend or close an account that
        breaks these Terms or the law, or that puts other users at risk. Sections that by their nature should continue
        (such as donation records, licences, disclaimers and governing law) still apply after termination.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    body: (
      <p>
        We may update these Terms from time to time. We will post the new version here with a new effective date. If
        the changes are significant, the app will ask you to accept them before you continue. If you keep using the
        Services after an update, you accept the new Terms.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    body: (
      <p>
        These Terms are governed by the laws of India. We will first try to resolve any dispute informally; please
        contact us. If it cannot be resolved, the courts in Bengaluru, Karnataka will have exclusive jurisdiction.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact and grievances',
    body: (
      <>
        <p>
          <strong>{LEGAL.entity}</strong> (BlueDot Foundation)
          <br />
          {LEGAL.address}
        </p>
        <ul>
          <li>Questions and support: <a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a></li>
          <li>Legal matters: <a href={`mailto:${LEGAL.legalEmail}`}>{LEGAL.legalEmail}</a></li>
          <li>Grievance Officer (privacy and complaints): <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a></li>
        </ul>
        <p>We will acknowledge complaints within 7 days and try to resolve them within 30 days.</p>
      </>
    ),
  },
]

export default function Terms() {
  return (
    <LegalLayout
      badge="Legal"
      title="Terms & Conditions"
      documentTitle="Terms & Conditions"
      effectiveDate={LEGAL.effectiveDate}
      intro={
        <p>
          Thank you for joining BlueDot in reviving India’s blue ecosystems. Please read these Terms carefully. They
          explain your rights and responsibilities when you use the <strong>{LEGAL.appName}</strong> app and our
          website.
        </p>
      }
      sections={sections}
    />
  )
}
