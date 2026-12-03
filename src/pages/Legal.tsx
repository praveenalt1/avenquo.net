import Seo from '../components/Seo';

export const Privacy = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#08142C] pt-28 pb-20 text-slate-200">
    <Seo
      title="Privacy Policy — Avenquo"
      description="Privacy Policy for avenquo.net describing our policies and procedures on the collection, use, and disclosure of your information."
      path="/privacy"
    />

    {/* Ambient background lighting */}
    <div className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-cyan-500/10 blur-[150px]" />
    <div className="pointer-events-none fixed bottom-10 right-1/4 h-[350px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />

    <article className="container-x relative z-10 max-w-4xl space-y-6">
      {/* Header Card */}
      <header className="rounded-3xl border border-cyan-400/20 bg-[#0A1838]/90 p-6 sm:p-10 shadow-[0_24px_70px_rgba(2,8,23,0.75)] backdrop-blur-2xl">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
          Legal &amp; Governance
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-mono text-cyan-300/90">
          Last updated: December 03, 2026
        </p>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.
          </p>
          <p>
            We use Your Personal Data to provide and improve the Service. We collect, use, and disclose Your information as described in this Privacy Policy and, where required by applicable law, only where We have a valid legal basis to do so, including Your consent (where consent is required).
          </p>
        </div>
      </header>

      {/* Interpretation and Definitions */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Interpretation and Definitions
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Interpretation</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-2">Definitions</h3>
        <p className="text-sm leading-relaxed text-slate-300">For the purposes of this Privacy Policy:</p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">Account</strong> means a unique account created for You to access Our Service or parts of Our Service.
          </li>
          <li>
            <strong className="text-white">Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
          </li>
          <li>
            <strong className="text-white">Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Privacy Policy) refers to Avenquo Associates, 350 Fifth Avenue, New York, NY 10118, USA.
          </li>
          <li>
            <strong className="text-white">Cookies</strong> are small files that are placed on Your computer, mobile device or any other device by a website, containing the details of Your browsing history on that website, among its many uses.
          </li>
          <li>
            <strong className="text-white">Country/State</strong> refers to: New York, United States.
          </li>
          <li>
            <strong className="text-white">Device</strong> means any device that can access the Service, such as a computer, a cell phone or a digital tablet.
          </li>
          <li>
            <strong className="text-white">Personal Data</strong> (or &quot;Personal Information&quot;) is any information that relates to an identified or identifiable individual. We use &quot;Personal Data&quot; and &quot;Personal Information&quot; interchangeably unless a law uses a specific term.
          </li>
          <li>
            <strong className="text-white">Service</strong> refers to the Website.
          </li>
          <li>
            <strong className="text-white">Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.
          </li>
          <li>
            <strong className="text-white">Usage Data</strong> refers to data collected automatically, either generated by the use of the Service or from the Service infrastructure itself (for example, the duration of a page visit).
          </li>
          <li>
            <strong className="text-white">User</strong> means any individual who accesses or uses the Service.
          </li>
          <li>
            <strong className="text-white">Website</strong> refers to avenquo.net, accessible from{' '}
            <a
              href="https://avenquo.net/"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              https://avenquo.net/
            </a>
            .
          </li>
          <li>
            <strong className="text-white">You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
          </li>
        </ul>
      </section>

      {/* Collecting and Using Your Personal Information */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Collecting and Using Your Personal Information
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Types of Data Collected</h3>

        <h4 className="text-sm sm:text-base font-semibold text-white pt-1">Personal Data</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include, but is not limited to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>Email address</li>
          <li>First name and last name</li>
          <li>Phone number</li>
          <li>Address, State, Province, ZIP/Postal code, City</li>
        </ul>

        <h4 className="text-sm sm:text-base font-semibold text-white pt-2">Usage Data</h4>
        <p className="text-sm leading-relaxed text-slate-300">Usage Data is collected automatically when using the Service.</p>
        <p className="text-sm leading-relaxed text-slate-300">
          Usage Data may include information such as Your Device&apos;s Internet Protocol address (e.g. IP address), browser type, browser version, the pages of Our Service that You visit, the time and date of Your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          When You access the Service by or through a mobile device, We may collect certain information automatically, including, but not limited to, the type of mobile device You use, Your mobile device&apos;s unique ID, the IP address of Your mobile device, Your mobile operating system, the type of mobile Internet browser You use, unique device identifiers and other diagnostic data.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We may also collect information that Your browser sends whenever You visit Our Service or when You access the Service by or through a mobile device.
        </p>

        <h4 className="text-sm sm:text-base font-semibold text-white pt-2">Tracking Technologies and Cookies</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          We use tracking technologies (such as cookies) to track the activity and to improve Our Service. The technologies We use may include:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">Cookies or Browser Cookies.</strong> A cookie is a small file placed on Your Device. You can instruct Your browser to refuse all Cookies or to indicate when a Cookie is being sent. However, if You do not accept Cookies, You may not be able to use some parts of Our Service.
          </li>
          <li>
            <strong className="text-white">Web Beacons.</strong> Certain sections of Our Service may contain small electronic files known as web beacons (also referred to as clear gifs, pixel tags, and single-pixel gifs) that permit the Company, for example, to count users who have visited those pages and for other related website statistics (for example, recording the popularity of a certain section and verifying system and server integrity).
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-300">
          Cookies can be &quot;Persistent&quot; or &quot;Session&quot; Cookies. Persistent Cookies remain on Your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close Your web browser.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Where required by law, We use non-essential cookies (that is, Cookies other than the Necessary / Essential Cookies described below) only with Your consent. You can withdraw or change Your consent at any time using Our cookie preferences tool (if available) or through Your browser/device settings. Withdrawing consent does not affect the lawfulness of processing based on consent before its withdrawal.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We use both Session and Persistent Cookies for the purposes set out below:
        </p>
        <ul className="list-disc pl-5 space-y-3 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <p className="font-semibold text-white">Necessary / Essential Cookies</p>
            <p className="text-xs font-mono text-cyan-300/90 mt-0.5">Type: Session Cookies · Administered by: Us</p>
            <p className="mt-1">
              Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.
            </p>
          </li>
          <li>
            <p className="font-semibold text-white">Cookies Policy / Notice Acceptance Cookies</p>
            <p className="text-xs font-mono text-cyan-300/90 mt-0.5">Type: Persistent Cookies · Administered by: Us</p>
            <p className="mt-1">
              Purpose: These Cookies identify whether users have accepted the use of cookies on the Website and record the consent choices You have made, so that We can honor those choices on future visits.
            </p>
          </li>
          <li>
            <p className="font-semibold text-white">Functionality Cookies</p>
            <p className="text-xs font-mono text-cyan-300/90 mt-0.5">Type: Persistent Cookies · Administered by: Us</p>
            <p className="mt-1">
              Purpose: These Cookies allow Us to remember choices You make when You use the Website, such as remembering Your Account login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter Your preferences every time You use the Website.
            </p>
          </li>
        </ul>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Use of Your Personal Data</h3>
        <p className="text-sm leading-relaxed text-slate-300">The Company may use Personal Data for the following purposes:</p>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">To provide and maintain Our Service</strong>, including to monitor the usage of Our Service.
          </li>
          <li>
            <strong className="text-white">To manage Your Account:</strong> to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.
          </li>
          <li>
            <strong className="text-white">For the performance of a contract:</strong> the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service.
          </li>
          <li>
            <strong className="text-white">To contact You:</strong> To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application&apos;s push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.
          </li>
          <li>
            <strong className="text-white">To provide You</strong> with news, special offers, and general information about other goods, services and events which We offer that are similar to those that You have already purchased or inquired about. We send such marketing communications only where permitted by applicable law: where prior consent is required (for example, under the laws applicable in the EEA and the UK), We will send them only with Your consent; otherwise, We may send them until You opt out. You may opt out or withdraw Your consent at any time by using the unsubscribe link in any marketing email We send or by contacting Us.
          </li>
          <li>
            <strong className="text-white">To manage Your requests:</strong> To attend and manage Your requests to Us.
          </li>
          <li>
            <strong className="text-white">For business transfers:</strong> We may use Your Personal Data to evaluate or conduct a merger, divestiture, restructuring, reorganization, dissolution, or other sale or transfer of some or all of Our assets, whether as a going concern or as part of bankruptcy, liquidation, or similar proceeding, in which Personal Data held by Us about Our Service users is among the assets transferred.
          </li>
          <li>
            <strong className="text-white">For other purposes:</strong> We may use Your information for other purposes, such as data analysis, identifying usage trends, determining the effectiveness of Our promotional campaigns, and evaluating and improving Our Service, products, services, marketing and Your experience.
          </li>
        </ul>

        <p className="text-sm leading-relaxed text-slate-300 pt-2">
          We may share Your Personal Data in the following situations:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">With Service Providers:</strong> We may share Your Personal Data with Service Providers to monitor and analyze the use of Our Service, and to contact You.
          </li>
          <li>
            <strong className="text-white">For business transfers:</strong> We may share or transfer Your Personal Data in connection with, or during negotiations of, any merger, sale of Company assets, financing, or acquisition of all or a portion of Our business to another company.
          </li>
          <li>
            <strong className="text-white">With Affiliates:</strong> We may share Your Personal Data with Our affiliates, in which case We will require those affiliates to honor this Privacy Policy. Affiliates include Our parent company and any other subsidiaries, joint venture partners or other companies that We control or that are under common control with Us.
          </li>
          <li>
            <strong className="text-white">With other users:</strong> If Our Service offers public areas, when You share Personal Data or otherwise interact in the public areas with other users, such information may be viewed by all users and may be publicly distributed outside the Service.
          </li>
          <li>
            <strong className="text-white">With Your consent:</strong> We may disclose Your Personal Data for any other purpose with Your consent.
          </li>
        </ul>

        <h4 className="text-sm sm:text-base font-semibold text-white pt-2">Text Messages Privacy Notice</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          You have the option to receive text (SMS) messages from Us. If You opt in to text messages, We will send You updates, notifications, and other communications as described below. When You opt in, We will collect and store the information You provide in connection with text messaging, such as Your phone number, the date and method of Your consent, and message delivery and read information.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          No mobile information will be shared with or sold to third parties or affiliates for marketing or promotional purposes. The phone numbers and consent records We collect for texting are never shared with anyone for any purpose, except the Service Providers that technically have to handle them to deliver the texts.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Consent to receive text messages is not a condition of any purchase or use of Our Service. If You consent to receive SMS from Us, You agree to receive text messages from Us related to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>Customer care and support</li>
          <li>Account notifications, such as activity, status, or renewal reminders</li>
          <li>Delivery notifications and updates on the status of a delivery</li>
          <li>Authentication messages, such as one-time passwords (OTP) and passcodes</li>
          <li>Security alerts, such as suspicious login attempts or unusual account activity</li>
          <li>Marketing and promotional offers, discounts, and other promotional content</li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-300">
          Reply STOP to opt-out. Reply HELP for support. Message &amp; data rates may apply. Messaging frequency may vary. Carriers are not liable for delayed or undelivered messages.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Retention of Your Personal Data</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use Your Personal Data to the extent necessary to comply with Our legal obligations (for example, if We are required to retain Your data to comply with applicable laws), resolve disputes, and enforce Our legal agreements and policies.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Where possible, We apply shorter retention periods and/or reduce identifiability by deleting, aggregating, or anonymizing data. Unless otherwise stated, the retention periods below are maximum periods (&quot;up to&quot;) and We may delete or anonymize data sooner when it is no longer needed for the relevant purpose. We apply different retention periods to different categories of Personal Data based on the purpose of processing and legal obligations:
        </p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">Account Information</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>User Accounts: retained for the duration of Your Account relationship plus up to 24 months after account closure to handle any post-termination issues or resolve disputes.</li>
            </ul>
          </li>
          <li>
            <strong className="text-white">Customer Support Data</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Support tickets and correspondence: up to 24 months from the date of ticket closure to resolve follow-up inquiries, track service quality, and defend against potential legal claims.</li>
              <li>Chat transcripts: up to 24 months for quality assurance and staff training purposes.</li>
            </ul>
          </li>
          <li>
            <strong className="text-white">Usage Data</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Website analytics data (cookies, IP addresses, device identifiers): up to 24 months from the date of collection, which allows us to analyze trends while respecting privacy principles.</li>
              <li>Server logs (IP addresses, access times): up to 24 months for security monitoring and troubleshooting purposes.</li>
            </ul>
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-300">
          Usage Data is retained in accordance with the retention periods described above, and may be retained longer only where necessary for security, fraud prevention, or legal compliance.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We may retain Personal Data beyond the periods stated above for different reasons:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>Legal obligation: We are required by law to retain specific data (e.g., financial records for tax authorities).</li>
          <li>Legal claims: Data is necessary to establish, exercise, or defend legal claims.</li>
          <li>Your explicit request: You ask Us to retain specific information.</li>
          <li>Technical limitations: Data exists in backup systems that are scheduled for routine deletion.</li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-300">
          You may request information about how long We will retain Your Personal Data by contacting Us.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          When retention periods expire, We securely delete or anonymize Personal Data according to the following procedures:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>Deletion: Personal Data is removed from Our systems and no longer actively processed.</li>
          <li>Backup retention: Residual copies may remain in encrypted backups for a limited period consistent with Our backup retention schedule and are not restored except where necessary for security, disaster recovery, or legal compliance.</li>
          <li>Anonymization: In some cases, We convert Personal Data into anonymous statistical data that cannot be linked back to You. This anonymized data may be retained indefinitely for research and analytics.</li>
        </ul>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Transfer of Your Personal Data</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          Your information, including Personal Data, is processed at the Company&apos;s operating offices and in any other places where the parties involved in the processing are located. This means that this information may be transferred to — and maintained on — computers located outside of Your state, province, country or other governmental jurisdiction where the data protection laws may differ from those of Your jurisdiction.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Where required by applicable law, We will ensure that international transfers of Your Personal Data are subject to appropriate safeguards and, where relevant, supplementary measures. The Company will take all steps reasonably necessary to ensure that Your data is treated securely and in accordance with this Privacy Policy and no transfer of Your Personal Data will take place to an organization or a country unless there are adequate controls in place, including the security of Your data and other personal information.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Delete Your Personal Data</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Our Service may give You the ability to delete certain information about You from within the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          You may update, amend, or delete Your information at any time by signing in to Your Account, if You have one, and visiting the account settings section that allows You to manage Your personal information. You may also contact Us to request access to, correct, or delete any Personal Data that You have provided to Us.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Please note, however, that We may need to retain certain information when We have a legal obligation or lawful basis to do so.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Disclosure of Your Personal Data</h3>
        <h4 className="text-sm sm:text-base font-semibold text-white pt-1">Business Transactions</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          If the Company is involved in a merger, acquisition or asset sale, Your Personal Data may be transferred. We will provide notice before Your Personal Data is transferred and becomes subject to a different Privacy Policy.
        </p>
        <h4 className="text-sm sm:text-base font-semibold text-white pt-1">Law Enforcement</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          Under certain circumstances, the Company may disclose Your Personal Data if required to do so by law or in response to valid requests by public authorities (e.g. a court or a government agency).
        </p>
        <h4 className="text-sm sm:text-base font-semibold text-white pt-1">Other Legal Requirements</h4>
        <p className="text-sm leading-relaxed text-slate-300">
          The Company may disclose Your Personal Data in the good-faith belief that such action is necessary to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>Comply with a legal obligation</li>
          <li>Protect and defend the rights or property of the Company</li>
          <li>Prevent or investigate possible wrongdoing in connection with the Service</li>
          <li>Protect the personal safety of Users of the Service or the public</li>
          <li>Protect against legal liability</li>
        </ul>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Security of Your Personal Data</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While We strive to use commercially reasonable means to protect Your Personal Data, We cannot guarantee its absolute security.
        </p>
      </section>

      {/* Detailed Information on the Processing of Your Personal Data */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Detailed Information on the Processing of Your Personal Data
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          The Service Providers We use may have access to Your Personal Data. These third-party vendors collect, store, use, process and transfer information about Your activity on Our Service in accordance with their Privacy Policies.
        </p>
        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Usage, Performance and Miscellaneous</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          We may use third-party Service Providers to maintain and improve Our Service.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <p className="font-semibold text-white">Google Places</p>
            <p className="mt-1">Google Places is a service that returns information about places using HTTP requests. It is operated by Google.</p>
            <p className="mt-1">Google Places service may collect information from You and from Your Device for security purposes.</p>
            <p className="mt-1">
              The information gathered by Google Places is held in accordance with the Privacy Policy of Google:{' '}
              <a
                href="https://www.google.com/intl/en/policies/privacy/"
                rel="external nofollow noopener noreferrer"
                target="_blank"
                className="text-cyan-300 underline hover:text-cyan-200 transition-colors"
              >
                https://www.google.com/intl/en/policies/privacy/
              </a>
            </p>
          </li>
        </ul>
      </section>

      {/* Children's and Minors' Privacy */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Children&apos;s and Minors&apos; Privacy
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          The Service is not directed to, and We do not knowingly collect Personal Information from, anyone under the age of 16.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          If You are a parent or guardian and You believe Your child has provided Us with Personal Information, please contact Us. If We become aware that We have collected Personal Information from anyone under the age of 16, We will take steps to remove that information from Our servers as soon as reasonably possible.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Some countries and states set a higher age at which an individual can consent to the processing of their own Personal Information. Where We rely on consent as a legal basis and the law applicable to a User sets an age higher than 16, We may require the consent of that User&apos;s parent or guardian before We collect and use their Personal Information.
        </p>
      </section>

      {/* Links to Other Websites */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Links to Other Websites
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          Our Service may contain links to other websites that are not operated by Us. If You click on a third-party link, You will be directed to that third party&apos;s site. We strongly advise You to review the Privacy Policy of every site You visit.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We have no control over and assume no responsibility for the content, privacy policies or practices of any third-party sites or services.
        </p>
      </section>

      {/* Changes to this Privacy Policy */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Changes to this Privacy Policy
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the &quot;Last updated&quot; date at the top of this Privacy Policy.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
        </p>
      </section>

      {/* Contact Us */}
      <section className="rounded-2xl border border-cyan-400/20 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Contact Us
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          If You have any questions about this Privacy Policy, You can contact Us:
        </p>
        <ul className="list-disc pl-5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            By email:{' '}
            <a
              href="mailto:contact@avenquo.net"
              className="font-mono text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              contact@avenquo.net
            </a>
          </li>
        </ul>
      </section>
    </article>
  </div>
);

export const Terms = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#08142C] pt-28 pb-20 text-slate-200">
    <Seo
      title="Terms and Conditions — Avenquo"
      description="Terms and Conditions governing the use of avenquo.net and Avenquo Associates services."
      path="/terms"
    />

    {/* Ambient background lighting */}
    <div className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-cyan-500/10 blur-[150px]" />
    <div className="pointer-events-none fixed bottom-10 right-1/4 h-[350px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />

    <article className="container-x relative z-10 max-w-4xl space-y-6">
      {/* Header Card */}
      <header className="rounded-3xl border border-cyan-400/20 bg-[#0A1838]/90 p-6 sm:p-10 shadow-[0_24px_70px_rgba(2,8,23,0.75)] backdrop-blur-2xl">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
          Legal &amp; Governance
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Terms and Conditions
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-mono text-cyan-300/90">
          Last updated: December 03, 2026
        </p>
        <p className="mt-6 text-sm leading-relaxed text-slate-300">
          Please read these terms and conditions carefully before using Our Service.
        </p>
      </header>

      {/* Interpretation and Definitions */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Interpretation and Definitions
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Interpretation</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-2">Definitions</h3>
        <p className="text-sm leading-relaxed text-slate-300">For the purposes of these Terms and Conditions:</p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where &quot;control&quot; means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.
          </li>
          <li>
            <strong className="text-white">Country/State</strong> refers to: New York, United States
          </li>
          <li>
            <strong className="text-white">Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in these Terms and Conditions) refers to Avenquo Associates, 350 Fifth Avenue, New York, NY 10118, USA.
          </li>
          <li>
            <strong className="text-white">Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.
          </li>
          <li>
            <strong className="text-white">Service</strong> refers to the Website.
          </li>
          <li>
            <strong className="text-white">Terms and Conditions</strong> (also referred to as &quot;Terms&quot;) means these Terms and Conditions, including any documents expressly incorporated by reference, which govern Your access to and use of the Service and form the entire agreement between You and the Company regarding the Service.
          </li>
          <li>
            <strong className="text-white">Third-Party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third party that is displayed, included, made available, or linked to through the Service.
          </li>
          <li>
            <strong className="text-white">Website</strong> refers to avenquo.net, accessible from{' '}
            <a
              href="https://avenquo.net/"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              https://avenquo.net/
            </a>
          </li>
          <li>
            <strong className="text-white">You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.
          </li>
        </ul>
      </section>

      {/* Acknowledgment */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Acknowledgment
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Your access to and use of the Service is also subject to Our Privacy Policy, which describes how We collect, use, and disclose personal information. Please read Our Privacy Policy carefully before using Our Service.
        </p>
      </section>

      {/* Links to Other Websites */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Links to Other Websites
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such websites or services.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We strongly advise You to read the terms and conditions and privacy policies of any third-party websites or services that You visit.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-2">
          Links from a Third-Party Social Media Service
        </h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The Service may display, include, make available, or link to content or services provided by a Third-Party Social Media Service. A Third-Party Social Media Service is not owned or controlled by the Company, and the Company does not endorse or assume responsibility for any Third-Party Social Media Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          You acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with Your access to or use of any Third-Party Social Media Service, including any content, goods, or services made available through them. Your use of any Third-Party Social Media Service is governed by that Third-Party Social Media Service&apos;s terms and privacy policies.
        </p>
      </section>

      {/* Termination */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Termination
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Upon termination, Your right to use the Service will cease immediately.
        </p>
      </section>

      {/* Limitation of Liability */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Limitation of Liability
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven&apos;t purchased anything through the Service.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of these Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party&apos;s liability will be limited to the greatest extent permitted by law.
        </p>
      </section>

      {/* "AS IS" and "AS AVAILABLE" Disclaimer */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          The Service is provided to You &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Without limiting the foregoing, neither the Company nor any of the company&apos;s provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.
        </p>
      </section>

      {/* Governing Law */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Governing Law
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          The laws of the Country/State, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.
        </p>
      </section>

      {/* Disputes Resolution */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Disputes Resolution
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.
        </p>
      </section>

      {/* For European Union (EU) Users */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          For European Union (EU) Users
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.
        </p>
      </section>

      {/* United States Legal Compliance */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          United States Legal Compliance
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a &quot;terrorist supporting&quot; country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.
        </p>
      </section>

      {/* Severability and Waiver */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Severability and Waiver
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Severability</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-2">Waiver</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party&apos;s ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
        </p>
      </section>

      {/* Translation Interpretation */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Translation Interpretation
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          These Terms and Conditions may have been translated if We have made them available to You on our Service. You agree that the original English text shall prevail in the case of a dispute.
        </p>
      </section>

      {/* Changes to These Terms and Conditions */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Changes to These Terms and Conditions
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the Service.
        </p>
      </section>

      {/* Contact Us */}
      <section className="rounded-2xl border border-cyan-400/20 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Contact Us
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          If you have any questions about these Terms and Conditions, You can contact us:
        </p>
        <ul className="list-disc pl-5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            By email:{' '}
            <a
              href="mailto:contact@avenquo.net"
              className="font-mono text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              contact@avenquo.net
            </a>
          </li>
        </ul>
      </section>
    </article>
  </div>
);

export const Cookies = () => (
  <div className="relative min-h-screen overflow-hidden bg-[#08142C] pt-28 pb-20 text-slate-200">
    <Seo
      title="Cookies Policy — Avenquo"
      description="Cookies Policy explaining what Cookies are and how Avenquo Associates uses them on avenquo.net."
      path="/cookies"
    />

    {/* Ambient background lighting */}
    <div className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-cyan-500/10 blur-[150px]" />
    <div className="pointer-events-none fixed bottom-10 right-1/4 h-[350px] w-[500px] rounded-full bg-violet-600/10 blur-[140px]" />

    <article className="container-x relative z-10 max-w-4xl space-y-6">
      {/* Header Card */}
      <header className="rounded-3xl border border-cyan-400/20 bg-[#0A1838]/90 p-6 sm:p-10 shadow-[0_24px_70px_rgba(2,8,23,0.75)] backdrop-blur-2xl">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
          Legal &amp; Governance
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Cookies Policy
        </h1>
        <p className="mt-2 text-xs sm:text-sm font-mono text-cyan-300/90">
          Last updated: December 03, 2026
        </p>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
          <p>
            This Cookies Policy explains what Cookies are and how We use them. You should read this policy so You can understand what type of cookies We use, or the information We collect using Cookies and how that information is used.
          </p>
          <p>
            Cookies do not typically contain any information that personally identifies a user, but personal information that We store about You may be linked to the information stored in and obtained from Cookies. For further information on how We use, store and keep your personal data secure, see our Privacy Policy, if and when We make it available within the Website or on our website.
          </p>
          <p>
            We do not store sensitive personal information, such as mailing addresses, account passwords, etc. in the Cookies We use.
          </p>
        </div>
      </header>

      {/* Interpretation and Definitions */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Interpretation and Definitions
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Interpretation</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
        </p>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-2">Definitions</h3>
        <p className="text-sm leading-relaxed text-slate-300">For the purposes of this Cookies Policy:</p>
        <ul className="list-disc pl-5 space-y-2.5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <strong className="text-white">Company</strong> (referred to as either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot; or &quot;Our&quot; in this Cookies Policy) refers to Avenquo Associates LLC, 350 Fifth Avenue, New York, NY 10118, USA.
          </li>
          <li>
            <strong className="text-white">Cookies</strong> means small files that are placed on Your computer, mobile device or any other device by a website, containing details of your browsing history on that website among its many uses.
          </li>
          <li>
            <strong className="text-white">Website</strong> refers to Avenquo Associates, accessible from{' '}
            <a
              href="https://avenquo.net/"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              https://avenquo.net/
            </a>
            .
          </li>
          <li>
            <strong className="text-white">You</strong> means the individual accessing or using the Website, or a company, or any legal entity on behalf of which such individual is accessing or using the Website, as applicable.
          </li>
        </ul>
      </section>

      {/* The use of the Cookies */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          The use of the Cookies
        </h2>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-1">Type of Cookies We Use</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          Cookies can be &quot;Persistent&quot; or &quot;Session&quot; Cookies. Persistent Cookies remain on your personal computer or mobile device when You go offline, while Session Cookies are deleted as soon as You close your web browser.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          Where required by law, We will request your consent before using Cookies that are not strictly necessary. Strictly necessary Cookies are used to provide the Website and cannot be switched off in our systems.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          We use both session and persistent Cookies for the purposes set out below:
        </p>
        <ul className="list-disc pl-5 space-y-3 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            <p className="font-semibold text-white">Necessary / Essential Cookies</p>
            <p className="text-xs font-mono text-cyan-300/90 mt-0.5">Type: Session Cookies · Administered by: Us</p>
            <p className="mt-1">
              Purpose: These Cookies are essential to provide You with services available through the Website and to enable You to use some of its features. They help to authenticate users and prevent fraudulent use of user accounts. Without these Cookies, the services that You have asked for cannot be provided, and We only use these Cookies to provide You with those services.
            </p>
          </li>
          <li>
            <p className="font-semibold text-white">Functionality Cookies</p>
            <p className="text-xs font-mono text-cyan-300/90 mt-0.5">Type: Persistent Cookies · Administered by: Us</p>
            <p className="mt-1">
              Purpose: These Cookies allow Us to remember choices You make when You use the Website, such as remembering your login details or language preference. The purpose of these Cookies is to provide You with a more personal experience and to avoid You having to re-enter your preferences every time You use the Website.
            </p>
          </li>
        </ul>

        <h3 className="text-base sm:text-lg font-semibold text-cyan-200 pt-3">Your Choices Regarding Cookies</h3>
        <p className="text-sm leading-relaxed text-slate-300">
          If You prefer to avoid the use of Cookies on the Website, first You must disable the use of Cookies in your browser and then delete the Cookies saved in your browser associated with the Website. You may use this option for preventing the use of Cookies at any time.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          If You do not accept Our Cookies, You may experience some inconvenience in your use of the Website and some features may not function properly.
        </p>
        <p className="text-sm leading-relaxed text-slate-300">
          If You&apos;d like to delete Cookies or instruct your web browser to delete or refuse Cookies, please visit the help pages of your web browser.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            For the Chrome web browser, please visit this page from Google:{' '}
            <a
              href="https://support.google.com/accounts/answer/32050"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors break-all"
            >
              https://support.google.com/accounts/answer/32050
            </a>
          </li>
          <li>
            For the Microsoft Edge browser, please visit this page from Microsoft:{' '}
            <a
              href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors break-all"
            >
              https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09
            </a>
          </li>
          <li>
            For the Firefox web browser, please visit this page from Mozilla:{' '}
            <a
              href="https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors break-all"
            >
              https://support.mozilla.org/en-US/kb/delete-cookies-remove-info-websites-stored
            </a>
          </li>
          <li>
            For the Safari web browser, please visit this page from Apple:{' '}
            <a
              href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac"
              rel="external nofollow noopener noreferrer"
              target="_blank"
              className="text-cyan-300 underline hover:text-cyan-200 transition-colors break-all"
            >
              https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac
            </a>
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-slate-300">
          For any other web browser, please visit your web browser&apos;s official web pages.
        </p>
      </section>

      {/* Changes to this Cookies Policy */}
      <section className="rounded-2xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Changes to this Cookies Policy
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          We may update this Cookies Policy from time to time. The &quot;Last updated&quot; date at the top indicates when it was last revised.
        </p>
      </section>

      {/* Contact Us */}
      <section className="rounded-2xl border border-cyan-400/20 bg-white/[0.05] p-6 sm:p-8 backdrop-blur-xl space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-white border-b border-white/10 pb-3">
          Contact Us
        </h2>
        <p className="text-sm leading-relaxed text-slate-300">
          If you have any questions about this Cookies Policy, You can contact us:
        </p>
        <ul className="list-disc pl-5 text-sm leading-relaxed text-slate-300 marker:text-cyan-400">
          <li>
            By email:{' '}
            <a
              href="mailto:contact@avenquo.net"
              className="font-mono text-cyan-300 underline hover:text-cyan-200 transition-colors"
            >
              contact@avenquo.net
            </a>
          </li>
        </ul>
      </section>
    </article>
  </div>
);
