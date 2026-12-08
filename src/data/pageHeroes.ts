// Title text for the top of the inner pages (see components/PageHero.tsx).
// Edit the words here; colours are Google blue / red / yellow / green.

import { DOMAIN_COLOR_HEX } from "./domains";

export interface PageHeroCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  color: string;
}

export const PAGE_HEROES = {
  domains: {
    eyebrow: "Five crafts, one club",
    title: "Our domains",
    subtitle: "Tech, Design, PR & Marketing, Sponsorship & Finance and Documentation. Play with them below, then dive into each one.",
    color: DOMAIN_COLOR_HEX.red,
  },
  upcoming: {
    eyebrow: "Something's brewing",
    title: "Stay tuned",
    subtitle: "Our next event is being planned. Follow us to be the first to know.",
    color: DOMAIN_COLOR_HEX.green,
  },
  privacy: {
    eyebrow: "Your data, explained",
    title: "Privacy Policy",
    subtitle: "What this website collects, why we collect it, who can see it and how you can ask us to change or delete it.",
    color: DOMAIN_COLOR_HEX.blue,
  },
  terms: {
    eyebrow: "The ground rules",
    title: "Terms of Service",
    subtitle: "The rules for using the GDG on Campus NMIT website, in plain language.",
    color: DOMAIN_COLOR_HEX.green,
  },
} satisfies Record<string, PageHeroCopy>;
