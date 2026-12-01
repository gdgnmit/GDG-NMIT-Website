import React from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import type { PageHeroCopy } from "@/data/pageHeroes";

// Shared layout for the Privacy Policy and Terms of Service pages: the usual
// page hero, a "last updated" line, a contents list and numbered sections.

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  hero: PageHeroCopy;
  lastUpdated: string;
  intro?: React.ReactNode;
  sections: LegalSection[];
  /** The other legal page, linked at the bottom. */
  related: { href: string; label: string };
}

const LegalPage = ({ hero, lastUpdated, intro, sections, related }: LegalPageProps) => (
  <main>
    <div className="pt-16">
      <PageHero {...hero} />
    </div>

    <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pb-16 sm:pb-24">
      <div className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
            On this page
          </p>
          <ol className="mt-3 space-y-2 text-sm">
            {sections.map((section, i) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-gray-600 dark:text-gray-400 hover:text-g-blue dark:hover:text-g-blue transition-colors duration-300"
                >
                  {i + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-3xl text-base leading-relaxed text-gray-700 dark:text-gray-300">
          <p className="text-sm text-gray-500 dark:text-gray-400">Last updated: {lastUpdated}</p>
          {intro && <div className="mt-4 space-y-4">{intro}</div>}

          {sections.map((section, i) => (
            <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                {i + 1}. {section.title}
              </h2>
              <div className="mt-3 space-y-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:text-g-blue [&_a]:underline-offset-2 hover:[&_a]:underline [&_strong]:text-gray-900 dark:[&_strong]:text-white">
                {section.body}
              </div>
            </section>
          ))}

          <p className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-6 text-sm text-gray-600 dark:text-gray-400">
            See also our{" "}
            <Link href={related.href} className="text-g-blue hover:underline">
              {related.label}
            </Link>
            .
          </p>
        </article>
      </div>
    </div>
  </main>
);

export default LegalPage;
