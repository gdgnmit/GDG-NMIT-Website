"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Calendar,
  CalendarDays,
  ArrowRight,
  MapPin,
  Instagram,
  Linkedin,
  Github,
  MessageSquare,
  Radio,
} from "lucide-react";
import MotionPreferences from "@/components/MotionPreferences";
import PageHero from "@/components/PageHero";
import GoogleDotsLoader from "@/components/GoogleDotsLoader";
import { PAGE_HEROES } from "@/data/pageHeroes";
import "@/styles/motion.css";

interface EventItem {
  _id: string;
  title: string;
  description?: string;
  date: string;
  venue?: string;
  speaker?: string;
}

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/gdgnmit",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/google-developer-groups-nmit/posts/?feedView=all",
    Icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/gdgnmit",
    Icon: Github,
  },
] as const;

function parseDDMMYYYY(dateStr: string): number {
  if (!dateStr) return 0;
  const parts = dateStr.split("/").map(Number);
  if (parts.length !== 3) return 0;
  const [day, month, year] = parts;
  return new Date(year, (month || 1) - 1, day || 1).getTime();
}

export default function UpcomingEventPage() {
  const [events, setEvents] = useState<EventItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/events")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data?.upcomingEvents) return;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const upcoming = (data.upcomingEvents as EventItem[])
          .filter((e) => e?.title && (!e.date || parseDDMMYYYY(e.date) >= today.getTime()))
          .sort((a, b) => parseDDMMYYYY(a.date) - parseDDMMYYYY(b.date));

        setEvents(upcoming.slice(0, 3));
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionPreferences>
      <main className="min-h-screen bg-white dark:bg-g-almost-black text-gray-900 dark:text-white">
        <div className="pt-16">
          <PageHero {...PAGE_HEROES.upcoming} />
        </div>

        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 pt-2 pb-16 sm:pb-24">
          <div className="mx-auto max-w-2xl rounded-2xl p-[1px] bg-gradient-to-r from-g-blue/35 via-g-red/25 to-g-green/35 dark:from-g-blue/40 dark:via-g-red/30 dark:to-g-green/40 shadow-sm forced-colors:border forced-colors:border-[CanvasText]">
            <div className="rounded-[15px] bg-gray-50/85 dark:bg-g-quite-black/90 px-6 py-8 sm:px-10 sm:py-10 text-center">
              <GoogleDotsLoader size="md" className="justify-center" />
              <h2 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                Next event in the works
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-300">
                We&apos;re putting together our upcoming workshops, tech talks, and community sessions at NMIT. Check
                back soon or follow our channels to catch announcements as soon as they drop.
              </p>
            </div>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="h-full flex flex-col justify-between gap-5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-g-blue/10 dark:bg-g-blue/15 text-g-blue dark:text-g-blue-secondary mb-4">
                  <Radio className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                  Follow us
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  Catch announcements, schedules, and registration links first on our socials.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow GDG NMIT on ${label} (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 px-3.5 py-2 text-xs sm:text-sm font-medium text-gray-800 dark:text-gray-100 hover:border-g-blue dark:hover:border-g-blue-secondary hover:text-g-blue dark:hover:text-g-blue-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-g-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-g-almost-black"
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="h-full flex flex-col justify-between gap-5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-g-red/10 dark:bg-g-red/15 text-g-red dark:text-g-red-secondary mb-4">
                  <CalendarDays className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                  Browse past events
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  See what we&apos;ve hosted before — from workshops and study jams to hackathons.
                </p>
              </div>
              <div>
                <Link
                  href="/event"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-900 dark:text-white hover:border-g-red dark:hover:border-g-red-secondary hover:text-g-red dark:hover:text-g-red-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-g-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-g-almost-black"
                >
                  <span>View past events</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="h-full flex flex-col justify-between gap-5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-g-yellow/15 dark:bg-g-yellow/15 text-amber-700 dark:text-g-yellow-secondary mb-4">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                  Have an idea? Talk to us
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  Want to suggest a topic, collaborate, or host a session with GDG NMIT?
                </p>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-900 dark:text-white hover:border-amber-600 dark:hover:border-g-yellow-secondary hover:text-amber-700 dark:hover:text-g-yellow-secondary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-g-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-g-almost-black"
                >
                  <span>Contact us</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {events.length > 0 && (
            <>
              <div className="border-t border-gray-200 dark:border-white/10 my-12" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                      more upcoming events
                    </h2>
                    <div className="h-0.5 w-10 bg-g-blue rounded-full mt-1.5" />
                  </div>
                  <Link
                    href="/event"
                    className="text-xs sm:text-sm font-semibold text-[#4285F4] hover:underline inline-flex items-center gap-1 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-g-blue focus-visible:ring-offset-2 dark:focus-visible:ring-offset-g-almost-black"
                  >
                    View all <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {events.map((item, idx) => (
                    <div
                      key={item._id || idx}
                      className="p-5 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:border-blue-500/40 transition-colors shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-mono mb-2">
                          <Calendar className="w-3.5 h-3.5 text-[#4285F4]" aria-hidden="true" />
                          <span>{item.date}</span>
                        </div>
                        <h3 className="font-bold text-base mb-1.5 line-clamp-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-4">
                          {item.description}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-100 dark:border-white/5">
                        <span className="flex items-center gap-1 truncate">
                          <MapPin className="w-3 h-3 text-[#EA4335] shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.venue || "NMIT"}</span>
                        </span>
                        {item.speaker && (
                          <span className="truncate font-medium">{item.speaker}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </MotionPreferences>
  );
}
