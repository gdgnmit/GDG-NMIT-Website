import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { PAGE_HEROES } from "@/data/pageHeroes";

const EMAIL = "gdg@nmit.ac.in";

const sections: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <>
        <p>
          These terms apply to your use of the website at gdgnmit.vercel.app, run by <strong>GDG on Campus NMIT</strong>,
          a student-led developer community at Nitte Meenakshi Institute of Technology, Bengaluru. By using the
          website you agree to them. If you do not agree, please do not use the website.
        </p>
        <p>
          We are a student chapter. This is not an official Google website. &ldquo;Google&rdquo;, &ldquo;Google
          Developer Groups&rdquo;, &ldquo;GDG&rdquo; and related names and logos are trademarks of Google LLC and are
          used here to describe our community.
        </p>
      </>
    ),
  },
  {
    id: "using-the-site",
    title: "Using the website",
    body: (
      <>
        <p>You may use the website for lawful purposes. You agree not to:</p>
        <ul>
          <li>send spam, advertising, or anything abusive, hateful, harassing, misleading or unlawful through the contact form;</li>
          <li>submit someone else&apos;s personal details without their permission;</li>
          <li>try to break into, overload or disrupt the website, its database or the admin area, or to get around its security or rate limits;</li>
          <li>use bots, scrapers or automated tools to collect data from the website in bulk;</li>
          <li>pretend to be another person, or to be a member or representative of GDG on Campus NMIT when you are not.</li>
        </ul>
        <p>
          The admin area is for authorised club members only. Trying to access it without permission is not allowed.
        </p>
      </>
    ),
  },
  {
    id: "your-messages",
    title: "Messages you send us",
    body: (
      <p>
        When you send a message through the contact form, you confirm that the details you give are accurate and that
        you are allowed to share them. You give us permission to read your message and use your contact details to
        reply to you. How we handle that information is explained in our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "events",
    title: "Events and registrations",
    body: (
      <>
        <p>
          Event dates, venues, speakers and agendas shown on the website are our best information at the time and may
          change or be cancelled. Please check our social media pages or your registration email for the latest
          details.
        </p>
        <p>
          Registering through a Google Form does not guarantee a seat, as capacity can be limited. At our events,
          please follow the instructions of the organisers, the rules of Nitte Meenakshi Institute of Technology and
          the Google Developer Groups community guidelines, and treat everyone with respect. We may refuse entry to or
          remove anyone who does not.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Our content and trademarks",
    body: (
      <>
        <p>
          The text, design, graphics, logos and other material on the website belong to GDG on Campus NMIT or are used
          with permission, and are protected by applicable intellectual property laws. You may view the website and
          share links to it. You may not copy, republish or sell our content without our written permission, except
          for fair, non-commercial use such as quoting a short passage with credit.
        </p>
        <p>
          Third-party names, logos and trademarks, including those of Google and our sponsors, belong to their
          respective owners.
        </p>
      </>
    ),
  },
  {
    id: "people-and-photos",
    title: "People shown on the website",
    body: (
      <p>
        Our Team and Events pages may show member names, photos and public profile links. If you appear on the website
        and would like your information or photo changed or removed, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> and
        we will deal with it promptly.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Links to other websites",
    body: (
      <p>
        The website links to and embeds services we do not control, such as Instagram, LinkedIn, GitHub, Google Maps
        and Google Forms. We are not responsible for their content or practices, and your use of them is governed by
        their own terms and privacy policies.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "No warranties",
    body: (
      <p>
        We are a volunteer student team, and we provide the website &ldquo;as is&rdquo; and &ldquo;as available&rdquo;.
        We try to keep the information accurate and the website running, but we do not promise that it will always be
        available, error-free or up to date. Nothing on the website is professional, legal or career advice.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limit of liability",
    body: (
      <p>
        To the fullest extent permitted by law, GDG on Campus NMIT and its organisers, volunteers and faculty coordinator
        are not liable for any indirect or consequential loss, or for any loss arising from your use of, or inability
        to use, the website. Nothing in these terms limits any right you have under law that cannot be limited.
      </p>
    ),
  },
  {
    id: "suspension",
    title: "Suspension and changes to the website",
    body: (
      <p>
        We may change, pause or remove any part of the website at any time, and we may block access for anyone who
        breaks these terms or misuses the website.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute about them or about your use of the website will be
        subject to the courts at Bengaluru, Karnataka.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these terms from time to time. The date at the top of this page shows when they were last
        updated. If you keep using the website after a change, you accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Questions about these terms? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or write to GDG on Campus NMIT,
        Nitte Meenakshi Institute of Technology, Yelahanka, Bengaluru, Karnataka 560064.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      hero={PAGE_HEROES.terms}
      lastUpdated="1 December 2026"
      intro={
        <p>
          Welcome to the GDG on Campus NMIT website. Please read these terms before you use it.
        </p>
      }
      sections={sections}
      related={{ href: "/privacy", label: "Privacy Policy" }}
    />
  );
}
