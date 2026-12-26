"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  ChevronDown,
  CookingPot,
  Mail,
  MapPin,
  Snowflake,
  Trees,
  Users,
  Waves,
  Wifi,
} from "lucide-react";
import { CottageMap } from "@/components/ui/CottageMap";
import { areaGuide } from "@/content/area-guide";
import { cottageFeatures } from "@/content/cottages";
import { faqs } from "@/content/faqs";
import { rates } from "@/content/rates";
import { fullAddress, siteContent } from "@/content/site";
import { Coast, Logo } from "./Coast";
import { Container } from "./Container";
import { Header } from "./Header";
import { Photos } from "./Photos";

const email = siteContent.contact.email;
const inquiry = `mailto:${email}?subject=Blue%20Waters%20cottage%20availability&body=${encodeURIComponent(
  "Hello Blue Waters,\n\nCould you let me know if you have a cottage available for our stay?\n\nArrival date: \nDeparture date: \nNumber of guests: \n\nThank you!",
)}`;

function Intro() {
  return (
    <Container className="pt-8 sm:pt-12 lg:pt-16">
      <div className="grid items-center gap-4 md:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--link)] sm:text-sm">
            <MapPin size={16} strokeWidth={2.2} /> {siteContent.tagline}
          </div>
          <h1 className="mt-4 text-[clamp(2.1rem,9.4vw,3.7rem)] leading-[1.08] font-bold tracking-[-0.053em] md:text-[clamp(2.5rem,5.1vw,3.85rem)]">
            Your cottage on
            <br />
            PEI’s North Shore<span className="text-[var(--link)]">.</span>
          </h1>
          <p className="mt-5 max-w-[54ch] text-base leading-7 sm:text-[17px]">
            Three two-bedroom cottages overlooking Brackley Bay, with covered verandahs, a heated pool,
            and the sandy beaches of PEI National Park just minutes away.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 max-[380px]:gap-x-3 sm:mt-7">
            <a className="spot-action" href="#contact">
              <Mail size={18} /> Check availability
            </a>
            <a
              className="flex items-center gap-2 py-2 text-[15px] max-[380px]:text-sm font-semibold hover:text-[var(--link)]"
              href="#rates"
            >
              View rates <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <Coast />
      </div>
    </Container>
  );
}

const amenities = [
  [BedDouble, "Two queen beds"],
  [Users, "Sleeps four"],
  [CookingPot, "Full kitchen"],
  [Snowflake, "Air conditioning"],
  [Wifi, "High-speed Wi-Fi"],
  [Trees, "Covered verandah"],
] as const;

function Stay() {
  return (
    <section
      id="cottages"
      className="grid items-start gap-10 py-16 sm:py-20 md:grid-cols-[1.2fr_1fr] lg:gap-20"
    >
      <div>
        <h2>Inside the cottages</h2>
        <p className="mt-4">
          Start the day with coffee on your covered verandah. Each cottage has two bedrooms, a pull-out
          sofa, and a gas barbecue for evenings at home.
        </p>
        <ul className="my-6 grid gap-4 min-[370px]:grid-cols-2 md:max-lg:grid-cols-1">
          {amenities.map(([Icon, label]) => (
            <li key={label} className="flex items-center gap-3 text-sm font-medium">
              <Icon size={19} className="text-[var(--link)]" />
              {label}
            </li>
          ))}
        </ul>
        <details className="group">
          <summary className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--link)]">
            All cottage amenities <ChevronDown size={16} className="group-open:rotate-180" />
          </summary>
          <ul className="mt-3 list-disc pl-5 text-sm leading-7 text-[var(--subtle)]">
            {cottageFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </details>
        <div id="pool" className="mt-7 flex items-start gap-4 border-t border-[var(--line)] pt-6">
          <Waves className="mt-1 shrink-0 text-[var(--link)]" />
          <div>
            <h3 className="font-semibold">Heated pool &amp; hot tub</h3>
            <p className="mt-2 text-[15px]">
              Take a swim after the beach or unwind in the hot tub. Our ten acres include a play area and
              a century farmhouse. Laundry, showers, and a washroom are by the pool.
            </p>
          </div>
        </div>
      </div>
      <aside id="rates" className="rounded-3xl border border-[var(--line)] p-6 lg:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-[var(--link)]">
          <CalendarDays size={17} /> {rates.season}
        </div>
        <h2 className="mt-3">Cottage rates</h2>
        <p className="mt-2 text-sm">{siteContent.seasonWindow}</p>
        <dl className="mt-4 divide-y divide-[var(--line)]">
          {rates.lines.map((rate) => (
            <div className="grid grid-cols-[1fr_auto] items-start gap-2 py-4" key={rate.label}>
              <dt className="font-semibold">
                {rate.label}
                <span className="block text-sm font-normal text-[var(--subtle)]">{rate.notes}</span>
              </dt>
              <dd className="text-right text-sm text-[var(--subtle)]">
                {rate.nightly && (
                  <div>
                    <strong className="text-xl font-semibold tracking-tight text-[var(--body)]">
                      {rate.nightly}
                    </strong>
                    /night
                  </div>
                )}
                {rate.nightly && "or "}
                <strong className="text-xl font-semibold tracking-tight text-[var(--body)]">
                  {rate.weekly}
                </strong>
                /week
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-6">{rates.policy}</p>
        <a href={inquiry} className="spot-action mt-6 w-full">
          <Mail size={18} />
          Email about dates
        </a>
      </aside>
    </section>
  );
}

function Location() {
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`;

  return (
    <section id="location" className="rounded-3xl bg-[var(--wash)] p-6 sm:p-10 lg:p-12">
      <h2>Explore Brackley Beach</h2>
      <p className="mt-4 max-w-xl">
        Find us on PEI’s North Shore, 15 km from Charlottetown and the airport, and 40 minutes from the
        Confederation Bridge.
      </p>
      <div className="mt-7 grid gap-x-14 gap-y-6 sm:grid-cols-2">
        {areaGuide.map(({ title, description }) => (
          <div key={title}>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-[15px]">{description}</p>
          </div>
        ))}
      </div>
      <figure className="mt-8">
        <CottageMap className="block h-72 w-full rounded-2xl sm:h-96" />
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-2">
            <MapPin size={18} className="shrink-0 text-[var(--link)]" />
            {fullAddress}
          </span>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-[var(--link)] hover:underline"
          >
            Open in Google Maps <ArrowUpRight size={16} />
          </a>
        </figcaption>
      </figure>
    </section>
  );
}

function Questions() {
  return (
    <section id="faq" className="grid items-start gap-6 py-16 sm:py-20 md:grid-cols-[1fr_1.6fr]">
      <h2>Common questions</h2>
      <div className="divide-y divide-[var(--line)]">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="flex items-center justify-between gap-4 py-4 font-semibold hover:text-[var(--link)]">
              {question} <ChevronDown className="shrink-0 group-open:rotate-180" size={18} />
            </summary>
            <p className="pb-5">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Spotlight() {
  const [night, setNight] = useState(false);
  return (
    <div id="overview" className="spotlight relative" data-night={night}>
      <div
        className="pointer-events-none absolute inset-0 flex justify-center sm:px-8"
        aria-hidden="true"
      >
        <div className="flex w-full max-w-7xl lg:px-8">
          <div className="w-full bg-[var(--paper)] ring-1 ring-[var(--line)]" />
        </div>
      </div>
      <Header night={night} toggle={() => setNight(!night)} />
      <main className="relative">
        <Intro />
        <Photos />
        <Container>
          <Stay />
          <Location />
          <Questions />
          <section
            id="contact"
            className="flex flex-wrap items-center justify-between gap-6 border-y border-[var(--line)] py-12"
          >
            <div>
              <h2>Have dates in mind?</h2>
              <p className="mt-3">Email your dates and guest count to check availability.</p>
              <a className="font-medium text-[var(--link)] hover:underline" href={inquiry}>
                {email}
              </a>
            </div>
            <a href={inquiry} className="spot-action">
              Email Blue Waters <ArrowUpRight size={17} />
            </a>
          </section>
        </Container>
      </main>
      <footer className="relative">
        <Container className="py-12">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Logo />
            <p className="text-sm">
              {fullAddress}
              <br />
              {siteContent.license}
            </p>
            <a
              href="#overview"
              className="flex items-center gap-2 text-sm font-medium hover:text-[var(--link)]"
            >
              Back to top <ArrowUp size={16} />
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
