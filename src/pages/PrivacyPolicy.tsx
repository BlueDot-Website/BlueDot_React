import { Link } from 'react-router-dom'
import LegalLayout from '../components/LegalLayout'
import type { LegalSection } from '../components/LegalLayout'
import { LEGAL } from '../utils/legal'

const providers = [
  { name: 'Supabase', purpose: 'Sign-in with OTP', data: 'Mobile number, login sessions' },
  { name: 'Indi.biz (SMS gateway)', purpose: 'Sending OTP and donation SMS', data: 'Mobile number, message text' },
  { name: 'Google Cloud (Mumbai region)', purpose: 'Hosting our servers and database', data: 'All app data we hold' },
  { name: 'Google Firebase', purpose: 'Push notifications and crash reports', data: 'Push token, device and crash details' },
  { name: 'Cashfree Payments', purpose: 'Processing donations and verifying PAN', data: 'Name, mobile, email, amount, PAN' },
  { name: 'Google Gemini / Vertex AI and Pl@ntNet', purpose: 'Identifying tree species from photos', data: 'Tree photos only' },
  { name: 'Bunny.net', purpose: 'Storing and delivering photos', data: 'Uploaded photos' },
  { name: 'Zoho', purpose: 'Sending emails such as receipts', data: 'Name, email address, email content' },
  { name: 'OpenStreetMap', purpose: 'Map tiles in the app', data: 'Your device’s IP address, when the map loads' },
  { name: 'Tally', purpose: 'Website contact form', data: 'Details you enter in the form' },
]

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <>
        <p>
          BlueDot Foundation is the public name of <strong>{LEGAL.entity}</strong>, a non-profit organisation based in
          Bengaluru, India (“BlueDot”, “we”, “us”). We operate the website <strong>{LEGAL.website}</strong> and the{' '}
          <strong>{LEGAL.appName}</strong> mobile app (Android package <code>{LEGAL.androidPackage}</code>).
        </p>
        <p>
          This policy explains what personal data we collect through the app and the website, why we collect it, who we
          share it with, and the choices you have. We are the Data Fiduciary for this data under India’s Digital
          Personal Data Protection Act, 2023 (“DPDP Act”) and the Information Technology Act, 2000.
        </p>
      </>
    ),
  },
  {
    id: 'data-we-collect',
    title: 'Data we collect',
    body: (
      <>
        <h3>Account and profile</h3>
        <ul>
          <li><strong>Mobile number</strong> (required). We use it to sign you in with a one-time password (OTP) sent by SMS.</li>
          <li><strong>Optional profile details</strong>: name, email address, city, date of birth and profile photo.</li>
          <li><strong>Activity in the app</strong>: trees you tag or are allotted, volunteering events and hours, campaigns you support, badges, impact points, streaks, referrals and your notification preferences.</li>
        </ul>

        <h3>Donations and tax receipts</h3>
        <ul>
          <li>Name, mobile number, email address, donation amount, payment method, payment reference and any message you add (for example, an occasion).</li>
          <li><strong>PAN</strong>, if you want an 80G tax receipt. We verify your PAN and the name linked to it through our verification partner and keep the result of that check.</li>
          <li>We do <strong>not</strong> receive or store your card number, UPI PIN or bank login. These are handled by our payment gateway, Cashfree Payments.</li>
        </ul>

        <h3>Location</h3>
        <p>
          The app asks for <strong>precise location</strong> only while you are using certain features:
        </p>
        <ul>
          <li>tagging a tree or suggesting a plantation site (the location is saved with the record);</li>
          <li>checking in or out of a volunteering event, to confirm you are at the event location. We also record the time and whether your device reported a simulated (“mock”) location.</li>
        </ul>
        <p>The app does not collect location in the background.</p>

        <h3>Photos and camera</h3>
        <ul>
          <li>Photos you take or choose from your gallery for tree tagging, site suggestions and your profile picture.</li>
          <li>The camera is also used to scan tree QR codes. QR scanning happens on your device.</li>
        </ul>

        <h3>Microphone</h3>
        <p>
          The optional noise meter (“eco vitals”) uses the microphone to measure the surrounding sound level in
          decibels. Only the loudness is read, on your device. Audio is <strong>not</strong> saved to your account or
          sent to us or anyone else.
        </p>

        <h3>Device and technical data</h3>
        <ul>
          <li>A push-notification token and your device platform, so we can send you notifications.</li>
          <li>Crash reports (device model, OS version, app version and the technical details of the error) to help us fix bugs.</li>
          <li>When you accept our Terms or this policy, we record the version you accepted, the date and time, your IP address and the app or browser identifier.</li>
        </ul>

        <h3>Website</h3>
        <ul>
          <li>If you use the contact form on our website, we receive the details you enter (such as name, email, phone and message). The form is provided by Tally.</li>
          <li>The website remembers your light/dark theme choice on your device. We do not use advertising cookies or ad trackers.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your data',
    body: (
      <ul>
        <li>To create and secure your account and sign you in.</li>
        <li>To process donations, issue receipts and 80G certificates, and file the statements that Indian tax law requires of us (such as Form 10BD).</li>
        <li>To record trees, plantation sites and volunteering, verify attendance and issue volunteer certificates.</li>
        <li>To identify tree species from your photos.</li>
        <li>To show your impact, badges and leaderboard position.</li>
        <li>To send you OTPs, receipts, event updates and other notifications by SMS, email or push notification. You can turn off non-essential notifications in the app settings.</li>
        <li>To prevent fraud and misuse (for example, fake check-ins), keep the service secure and fix problems.</li>
        <li>To meet legal obligations and respond to lawful requests from authorities.</li>
      </ul>
    ),
  },
  {
    id: 'visible-to-others',
    title: 'What other people can see',
    body: (
      <>
        <p>
          <strong>Leaderboards</strong> show your name, city and profile photo to other app users. If you leave your
          name blank, you are shown as “Anonymous”. You can change these fields at any time in your profile.
        </p>
        <p>
          <strong>Volunteer certificates</strong> carry a verification link. Anyone who has that link can confirm the
          certificate is genuine and see the details printed on it.
        </p>
        <p>We never publish your mobile number, email address, PAN, date of birth or donation amounts.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share data with',
    body: (
      <>
        <p>
          We do <strong>not sell</strong> your personal data, and we do not share it for advertising. We share it only
          with the service providers below, and only what each one needs to do its job for us:
        </p>
        {/* Table on tablet/desktop, stacked cards on phones */}
        <table className="legal-table">
          <thead>
            <tr>
              <th>Provider</th>
              <th>Purpose</th>
              <th>Data involved</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((p) => (
              <tr key={p.name}>
                <td>{p.name}</td>
                <td>{p.purpose}</td>
                <td>{p.data}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="legal-cards">
          {providers.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>
              <span><em>Purpose:</em> {p.purpose}</span>
              <span><em>Data:</em> {p.data}</span>
            </li>
          ))}
        </ul>
        <p>
          We may also disclose data when the law requires it: to tax authorities for donation reporting, or in response
          to a valid order from a court or government authority.
        </p>
      </>
    ),
  },
  {
    id: 'international',
    title: 'Where your data is stored',
    body: (
      <p>
        Our main servers and database are in India (Google Cloud, Mumbai). Some providers listed above, such as
        Pl@ntNet and Bunny.net, may process data on servers outside India. Where that happens, we rely on the
        provider’s contractual and security commitments, and we transfer data only as permitted under Indian law.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep data',
    body: (
      <ul>
        <li><strong>Account and profile data</strong>: until you delete your account.</li>
        <li>
          <strong>Donation records and 80G receipts</strong>: for as long as Indian tax and charity laws require
          (generally at least 8 years), even after you delete your account.
        </li>
        <li>
          <strong>Trees and volunteering records</strong>: kept as part of our project records after account
          deletion, but no longer linked to your name.
        </li>
        <li><strong>Crash reports</strong>: kept for up to 90 days by Firebase Crashlytics.</li>
        <li><strong>Consent records</strong>: kept as proof of consent for as long as the law requires.</li>
      </ul>
    ),
  },
  {
    id: 'delete-account',
    title: 'Deleting your account',
    body: (
      <>
        <p>
          <strong>In the app:</strong> open <strong>Profile → Settings</strong>, scroll to <strong>Danger Zone</strong>{' '}
          and tap <strong>Delete Account</strong>. Your account is deleted straight away and you are signed out.
        </p>
        <p>
          <strong>By email:</strong> if you no longer have the app, email{' '}
          <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a> with the subject “Account deletion request”
          and your registered mobile number. We may check that the account is yours, and we will complete the deletion
          within 30 days.
        </p>
        <p><strong>What is deleted:</strong></p>
        <ul>
          <li>your name, email address, city, date of birth and profile photo;</li>
          <li>your mobile number and sign-in account;</li>
          <li>your PAN details and PAN verification record on your profile;</li>
          <li>your push-notification token, and your name and photo on leaderboards.</li>
        </ul>
        <p><strong>What we keep, and why:</strong></p>
        <ul>
          <li>donation records and 80G receipts (including donor name, mobile number and PAN), which tax law requires us to keep, generally for at least 8 years;</li>
          <li>trees, plantation sites and volunteering hours, kept as anonymous project records that are no longer linked to you.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights and choices',
    body: (
      <>
        <p>Under the DPDP Act and other applicable laws, you can:</p>
        <ul>
          <li>access a summary of the personal data we hold about you. In the app, go to Profile → Settings → Legal → Export My Data and we will email you a copy;</li>
          <li>correct or update your data, most of which you can edit in your profile;</li>
          <li>delete your account and personal data, as described above;</li>
          <li>withdraw consent. Note that some features, such as sign-in or 80G receipts, cannot work without the related data;</li>
          <li>turn off location, camera, microphone or notification permissions in your phone settings at any time;</li>
          <li>nominate another person to exercise your rights if you die or become unable to do so;</li>
          <li>raise a complaint with our Grievance Officer and, if it is not resolved, with the Data Protection Board of India.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security',
    body: (
      <p>
        All data between the app and our servers is encrypted in transit (HTTPS). Access to personal data is limited
        to authorised staff. Payments are processed by a PCI-DSS compliant gateway. No system is
        completely secure. If a breach affects your personal data, we will inform you and the authorities as the law
        requires.
      </p>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        You must be at least 13 years old to use the app. If you are under 18, you may use it only with the
        permission and supervision of a parent or legal guardian, who agrees to this policy on your behalf. We do not
        knowingly target advertising at, or track, children. If you believe a child has given us data without
        permission, contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy when our app or the law changes. We will post the new version on this page with a
        new effective date. If the changes are significant, the app will ask you to review and accept them.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact and grievance officer',
    body: (
      <>
        <p>For any question, request or complaint about your personal data, contact our Grievance Officer:</p>
        <p>
          <strong>Grievance Officer, {LEGAL.entity}</strong>
          <br />
          {LEGAL.address}
          <br />
          Email: <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>
        </p>
        <p>We will acknowledge your request within 7 days and try to resolve it within 30 days.</p>
      </>
    ),
  },
]

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      badge="Legal"
      title="Privacy Policy"
      documentTitle="Privacy Policy"
      effectiveDate={LEGAL.effectiveDate}
      intro={
        <p>
          This Privacy Policy applies to the <strong>{LEGAL.appName}</strong> mobile app and the BlueDot website. By
          using them, you agree to the collection and use of your data as described here. Please also read our{' '}
          <Link to="/terms">Terms &amp; Conditions</Link>.
        </p>
      }
      sections={sections}
    />
  )
}
