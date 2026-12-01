import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { PAGE_HEROES } from "@/data/pageHeroes";

const EMAIL = "gdg@nmit.ac.in";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          This website is run by <strong>GDG on Campus NMIT</strong>, a student-led developer community at Nitte
          Meenakshi Institute of Technology, Yelahanka, Bengaluru, Karnataka 560064, India. In this policy,
          &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean the GDG on Campus NMIT team.
        </p>
        <p>
          We are a student chapter. This is not an official Google website, and Google does not operate it or have
          access to the information we collect through it.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>We keep the amount of data we collect small. The website collects only the following.</p>
        <ul>
          <li>
            <strong>Contact form.</strong> When you use the form on the <Link href="/contact">Contact page</Link>, we
            collect your name, email address, phone number and message, plus the date and time you sent it.
          </li>
          <li>
            <strong>Event registration.</strong> The &ldquo;Register&rdquo; button on an event page takes you to a
            Google Form. Anything you enter there is collected by that form, not by this website, and Google&apos;s
            terms and privacy policy apply to it. We receive the responses to run the event.
          </li>
          <li>
            <strong>Team and event information.</strong> Our Team page shows members&apos; names, roles, domains,
            photos and, where they have chosen to share them, LinkedIn and GitHub links. Our event pages show event
            titles, dates, venues and speakers. This is published by us and is not collected from visitors.
          </li>
          <li>
            <strong>Technical data.</strong> Like any website, our hosting provider automatically records basic
            request information such as your IP address, browser type, device type, the pages requested and the
            time. We also use your IP address briefly to limit repeated sign-in attempts to our admin area.
          </li>
        </ul>
        <p>
          We do not have user accounts for visitors, and you do not need to sign in to use the public website. We do
          not ask for payment details, government ID numbers or other sensitive information.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>To read and reply to the messages you send us through the contact form.</li>
          <li>To organise and run events, including those you register for through our Google Forms.</li>
          <li>To keep the website secure, working and free of spam and abuse.</li>
          <li>To show our current team members on the Team page.</li>
        </ul>
        <p>
          We do not sell your information, and we do not use it for advertising or to build profiles about you. We
          will only email or call you about something you asked about, or about an event you signed up for.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-storage",
    title: "Cookies and browser storage",
    body: (
      <>
        <p>
          The website does <strong>not</strong> use advertising cookies, tracking pixels or third-party analytics. It
          stores a few small items in your browser so the site works the way you expect:
        </p>
        <ul>
          <li>
            <strong>Theme.</strong> Your light or dark mode choice is saved in local storage so it is remembered on
            your next visit.
          </li>
          <li>
            <strong>Intro and pop-up flags.</strong> Whether you have already seen the loading intro or an
            announcement pop-up is saved in session storage, which is cleared when you close the tab.
          </li>
          <li>
            <strong>Game score.</strong> If you play the dinosaur game on the Domains page, your high score is saved
            in local storage.
          </li>
          <li>
            <strong>Admin session cookie.</strong> Only authorised club members who sign in to the admin area receive
            a secure, HTTP-only cookie that lasts up to 8 hours. Regular visitors never get this cookie.
          </li>
        </ul>
        <p>
          These items stay on your device, are not sent to us for tracking, and you can clear them at any time in
          your browser settings.
        </p>
      </>
    ),
  },
  {
    id: "who-we-share-with",
    title: "Services that handle your data",
    body: (
      <>
        <p>We use a few trusted services to run the website. They process data only to provide their service to us.</p>
        <ul>
          <li>
            <strong>Vercel</strong> hosts the website and records standard server logs.
          </li>
          <li>
            <strong>MongoDB Atlas</strong> stores our database, including contact form messages and the team and event
            information shown on the site.
          </li>
          <li>
            <strong>Cloudinary</strong> stores and delivers team member photos.
          </li>
          <li>
            <strong>Google</strong> provides the map embedded on the Contact page and the Google Forms we use for
            registrations. Google may receive your IP address and set its own cookies when the map loads.
          </li>
        </ul>
        <p>
          Our footer also links to Instagram, LinkedIn and GitHub. Those sites have their own privacy policies, and we
          are not responsible for how they handle your data. Some of these providers may store data on servers
          outside India.
        </p>
        <p>
          Beyond these services, we share personal information only if the law requires it, or with NMIT where it is
          needed to run a college event or deal with a safety or conduct issue.
        </p>
      </>
    ),
  },
  {
    id: "how-long",
    title: "How long we keep it",
    body: (
      <p>
        Team page information (names, roles, photos and profile links) is kept only while you are an active member of
        the club, and is removed once you graduate or leave. We keep contact form messages and event registration
        details for up to four years, and then delete them. Technical logs are kept by our hosting provider for a
        short period under its own policy. You can ask us to delete your information sooner at any time (see
        &ldquo;Your choices and rights&rdquo; below).
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    body: (
      <p>
        The website is served over HTTPS. Access to our database and admin area is limited to the club&apos;s Tech Lead and
        Co-Lead, and the admin area is protected by a password, signed session cookies and sign-in rate limiting. No
        method of storing or sending data online is completely secure, so we cannot promise absolute security, but we
        take reasonable steps to protect what you give us.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>
          We handle personal data in line with applicable Indian law, including the Digital Personal Data Protection
          Act, 2023. You can write to us at any time to:
        </p>
        <ul>
          <li>ask what personal information of yours we hold;</li>
          <li>ask us to correct information that is wrong or out of date;</li>
          <li>ask us to delete your information, including a contact form message you sent;</li>
          <li>withdraw consent you gave us earlier, for example to being contacted;</li>
          <li>ask to have a team page photo or profile link removed or changed.</li>
        </ul>
        <p>
          Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> from the address you used, with a clear description of your
          request. We may need to confirm it is really you before we act on it. We aim to reply within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as the website or the law changes, for example if we add a new feature that
        collects data. The date at the top of this page shows when it was last updated. Continuing to use the
        website after a change means you accept the updated policy.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions or requests about your privacy? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or write to GDG on
        Campus NMIT, Nitte Meenakshi Institute of Technology, Yelahanka, Bengaluru, Karnataka 560064.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      hero={PAGE_HEROES.privacy}
      lastUpdated="1 December 2026"
      intro={
        <p>
          Your privacy matters to us. This policy explains what personal information the GDG on Campus NMIT website
          collects, how we use it and the choices you have. By using the website you agree to the practices described
          here.
        </p>
      }
      sections={sections}
      related={{ href: "/terms", label: "Terms of Service" }}
    />
  );
}
