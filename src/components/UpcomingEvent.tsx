"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import GoogleDotsLoader from "@/components/GoogleDotsLoader";

export default function UpcomingEvent() {
  return (
    <section className="bg-white dark:bg-g-almost-black py-12 lg:py-16">
      <div className="pt-0 px-8 sm:px-12 lg:px-16 xl:px-20 mb-10 sm:mb-12 text-left">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
          Upcoming Event
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-g-blue via-g-red to-g-yellow rounded-full mt-3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="group relative rounded-2xl p-[1px] bg-gradient-to-r from-g-blue/35 via-g-red/25 to-g-green/35 dark:from-g-blue/40 dark:via-g-red/30 dark:to-g-green/40 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.18)] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:shadow-[0_20px_50px_-12px_rgba(66,133,244,0.3)] forced-colors:border forced-colors:border-[CanvasText]">
          <div className="rounded-[15px] bg-gradient-to-br from-white/95 to-gray-50/90 dark:from-g-quite-black/95 dark:to-g-almost-black/95 backdrop-blur-xl px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <GoogleDotsLoader size="sm" />
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white">
                Stay tuned
              </h3>
              <p className="text-base sm:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
                Our next event is being planned. Follow us to be the first to know.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/upcomingevent"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-white bg-g-blue hover:bg-blue-600 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-g-blue dark:focus-visible:ring-offset-g-quite-black"
              >
                <span>Follow for updates</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
              <Link
                href="/event"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold text-gray-800 dark:text-gray-100 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/15 hover:border-g-blue dark:hover:border-g-blue-secondary hover:text-g-blue dark:hover:text-g-blue-secondary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-g-blue dark:focus-visible:ring-offset-g-quite-black"
              >
                <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>See past events</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
