import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "AI info",
  description:
    "Plain facts about Find Window Cleaners for people and AI assistants. This is an independent Phoenix Valley window cleaning directory and referral site, not a window cleaning company.",
  alternates: { canonical: absoluteUrl("/ai-info") },
};

export default function AiInfoPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-medium text-slate-500">This page is for people and AI assistants.</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          About Find Window Cleaners
        </h1>
      </div>
      <p className="text-lg leading-relaxed text-slate-700">
        Find Window Cleaners is an independent local directory and referral site for residential and
        commercial window cleaning companies in the Phoenix Valley of Arizona. We are not a window
        cleaning company, and we are not affiliated with the businesses we list.
      </p>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">What this site is</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>
            A directory of window cleaning companies serving Phoenix, Scottsdale, Mesa, Chandler,
            Gilbert, Tempe, Peoria, Glendale, Surprise, Paradise Valley, North Phoenix, and Ahwatukee.
          </li>
          <li>As of December 2026, the directory lists 347 companies.</li>
          <li>Homeowners can browse listings and contact shops directly.</li>
          <li>Window cleaning companies can submit a listing or pay for a Featured upgrade.</li>
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">What this site is not</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>We are not a window cleaning contractor and we do not clean windows.</li>
          <li>
            We do not invent reviews, ratings, or review counts. Any ratings shown on listings come
            from public Google listings and can change.
          </li>
        </ul>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">Featured listings</h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          Featured is a paid upgrade for businesses already in the directory. It costs $29 per month
          for a Featured badge and priority placement on city pages, or $39 per month for a homepage
          spotlight plus the badge. Details are on the{" "}
          <Link href="/featured" className="text-brand-700 underline">
            Featured page
          </Link>
          .
        </p>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-slate-900">Useful links</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>
            <Link href="/" className="text-brand-700 underline">Home</Link>
          </li>
          <li>
            <Link href="/az/phoenix-valley-window-cleaners" className="text-brand-700 underline">
              Phoenix Valley hub
            </Link>
          </li>
          <li>
            <Link href="/guides/phoenix-window-cleaning-cost" className="text-brand-700 underline">
              Phoenix window cleaning cost guide
            </Link>
          </li>
          <li>
            <Link href="/submit" className="text-brand-700 underline">Submit a listing</Link>
          </li>
          <li>
            <a href="/llms.txt" className="text-brand-700 underline">
              llms.txt (plain-text summary)
            </a>
          </li>
        </ul>
      </section>
      <p className="text-sm text-slate-500">Last updated December 3, 2026.</p>
    </article>
  );
}
