import React from "react";
import Link from "next/link";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/Icons";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { Reveal } from "@/components/Reveal";
import { PROFILE, SERVICES, SKILL_CATEGORIES } from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="bg-transparent">
      {/* HERO SECTION */}
      <section className="border-b border-earth/45">
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-24 sm:px-10 sm:pt-20 sm:pb-32 lg:px-12 lg:pt-28 lg:pb-36">
          {/* Editorial top index strip */}
          <div className="mb-14 flex flex-wrap items-center justify-between gap-4 border-b border-earth/40 pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-amber/80">
            <span>{PROFILE.role}</span>
            <span className="inline-flex items-center gap-2 text-amber">
              <span aria-hidden="true" className="h-1.5 w-1.5 bg-amber" />
              <span>{PROFILE.availability}</span>
            </span>
          </div>

          <div className="grid gap-14 lg:grid-cols-12 lg:items-end lg:gap-12">
            {/* Left asymmetric typography column */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2.5 border border-amber/60 bg-charcoal/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 animate-pulse bg-amber"
                />
                <span>Freelance Web Developer • Available for Hire</span>
              </div>

              <h1 className="mt-6 font-serif text-6xl leading-[0.94] font-medium tracking-[-0.02em] text-amber sm:text-7xl lg:text-[6.75rem]">
                {PROFILE.name}
              </h1>

              <p className="mt-8 max-w-2xl font-serif text-2xl leading-snug font-normal italic text-amber sm:text-3xl lg:text-[2.25rem]">
                {PROFILE.headline}
              </p>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-amber/90 sm:text-lg">
                {PROFILE.intro}
              </p>

              {/* CTAs */}
              <div className="mt-11 flex flex-wrap items-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 border border-amber bg-amber px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-amber"
                >
                  <span>Hire Me / Start a Project</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <Link
                  href="/#services"
                  className="inline-flex items-center gap-3 border border-earth bg-charcoal/70 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-amber transition-colors duration-300 hover:border-amber hover:bg-earth/25"
                >
                  <span>View Services</span>
                </Link>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-2 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-amber/80 transition-colors duration-200 hover:text-amber"
                >
                  <span>Explore Projects</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Right column: restrained architectural monograph dossier */}
            <aside className="lg:col-span-4">
              <div className="relative border border-earth/60 bg-charcoal/80 p-6 sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-amber"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-amber"
                />

                <div className="flex items-center justify-between border-b border-earth/40 pb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-earth">
                    Freelance Dossier
                  </span>
                  <span className="font-serif text-xl font-semibold tracking-wider text-amber">
                    {PROFILE.monogram}
                  </span>
                </div>

                <dl className="mt-5 space-y-4">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      Status
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-2 text-sm text-amber">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse bg-amber"
                      />
                      <span>Open for Client Projects</span>
                    </dd>
                  </div>
                  <div className="border-t border-earth/30 pt-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      Services
                    </dt>
                    <dd className="mt-1 text-sm text-amber">
                      Business Websites, Portfolios, Landing Pages, Full-Stack
                      &amp; UI Fixes
                    </dd>
                  </div>
                  <div className="border-t border-earth/30 pt-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      Direct Contact
                    </dt>
                    <dd className="mt-1.5 flex flex-col gap-1 font-mono text-xs text-amber">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="transition-opacity hover:opacity-80"
                      >
                        {PROFILE.email}
                      </a>
                      <a
                        href={PROFILE.phoneHref}
                        className="text-amber/85 transition-opacity hover:opacity-80"
                      >
                        {PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="border-t border-earth/30 pt-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      GitHub
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-amber transition-opacity hover:opacity-80"
                      >
                        <span>github.com/paven13</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 01 — ABOUT */}
      <section id="about" className="scroll-mt-24 border-b border-earth/45">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
          <Reveal>
            <div className="border border-earth/45 bg-charcoal/80 p-8 sm:p-12 lg:p-14">
              <div className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-earth">
                    01 — About
                  </p>
                  <h2 className="mt-4 font-serif text-4xl leading-[1.05] font-medium text-amber sm:text-5xl">
                    Thoughtful systems, built from fundamentals.
                  </h2>
                </div>

                <div className="lg:col-span-8 lg:pl-8">
                  <div className="space-y-6 text-base leading-[1.85] text-amber/85 sm:text-lg">
                    <p>
                      I am an Information Technology undergraduate at{" "}
                      <span className="text-amber underline decoration-earth underline-offset-4">
                        Kongu Engineering College
                      </span>
                      , focused on developing clear, dependable software that
                      addresses concrete academic, operational, and user-facing
                      needs.
                    </p>
                    <p>
                      My work spans structured backend engineering and modern
                      web interfaces—from Java applications utilizing JDBC,
                      multithreading, and relational database schemas to
                      component-driven React and Next.js storefronts written in
                      TypeScript.
                    </p>
                    <p>
                      I approach software development through steady
                      experimentation and practical problem-solving: modeling
                      clean data constraints, verifying edge cases with
                      automated tests, and iterating until both the underlying
                      architecture and the user interface feel deliberate.
                    </p>
                  </div>

                  {/* Structured editorial ledger */}
                  <dl className="mt-12 grid divide-y divide-earth/35 border-y border-earth/45 sm:grid-cols-2 sm:divide-y-0">
                    <div className="py-5 sm:border-r sm:border-earth/35 sm:pr-6">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-earth">
                        Institution
                      </dt>
                      <dd className="mt-2 text-sm text-amber">
                        Kongu Engineering College (Autonomous)
                      </dd>
                    </div>
                    <div className="py-5 sm:pl-6">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-earth">
                        Program
                      </dt>
                      <dd className="mt-2 text-sm text-amber">
                        {PROFILE.degree}
                      </dd>
                    </div>
                    <div className="border-t border-earth/35 py-5 sm:border-r sm:pr-6">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-earth">
                        Technical Interests
                      </dt>
                      <dd className="mt-2 text-sm text-amber">
                        Backend Systems, Relational Databases, TypeScript Web
                        Apps
                      </dd>
                    </div>
                    <div className="border-t border-earth/35 py-5 sm:pl-6">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-earth">
                        Location
                      </dt>
                      <dd className="mt-2 text-sm text-amber">
                        {PROFILE.location}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 02 — SERVICES */}
      <section id="services" className="scroll-mt-24 border-b border-earth/45">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-earth/45 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-earth">
                  02 — Freelance Services
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.05] font-medium text-amber sm:text-5xl">
                  What I Build for Clients
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-amber/80">
                Available for freelance projects—from clean business websites
                and landing pages to full-stack applications and targeted UI
                fixes.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px border border-earth/50 bg-earth/50 md:grid-cols-2">
            {SERVICES.map((service, idx) => (
              <Reveal
                key={service.title}
                delayMs={idx * 60}
                className="bg-charcoal/85 p-7 sm:p-9"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium text-amber sm:text-3xl">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-earth">
                    {service.index}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-amber/80 sm:text-base">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="border border-earth/60 bg-earth/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-amber/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 border border-earth/45 bg-charcoal/75 px-6 py-5 sm:flex-row sm:items-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber/80">
                Custom project scopes — reach out to discuss requirements &amp;
                timelines.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-amber transition-opacity hover:opacity-80"
              >
                <span>Discuss Your Project</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 — SKILLS */}
      <section id="skills" className="scroll-mt-24 border-b border-earth/45">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-earth/45 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-earth">
                  03 — Technical Stack
                </p>
                <h2 className="mt-4 font-serif text-4xl leading-[1.05] font-medium text-amber sm:text-5xl">
                  Skills &amp; Technologies
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-amber/80">
                Languages, frameworks, databases, and tools actively used across
                my public repositories on GitHub.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-px border border-earth/50 bg-earth/50 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category, idx) => (
              <Reveal
                key={category.title}
                delayMs={idx * 60}
                className={`bg-charcoal/85 p-7 sm:p-8 ${
                  idx === SKILL_CATEGORIES.length - 1
                    ? "md:col-span-2 lg:col-span-2"
                    : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl font-medium text-amber">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs text-earth">
                    {category.index}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-amber/75">
                  {category.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="border border-earth/60 bg-earth/10 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-amber/90 transition-colors duration-200 hover:border-amber hover:bg-earth/20"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — FEATURED PROJECTS */}
      <FeaturedProjectsSection />

      {/* SECTION 05 — CONTACT */}
      <section id="contact" className="scroll-mt-24">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32 lg:px-12">
          <Reveal>
            <div className="border border-earth/55 bg-charcoal/85 p-8 sm:p-12 lg:p-16">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-earth">
                    05 — Contact
                  </p>
                  <h2 className="mt-4 font-serif text-4xl leading-[1.05] font-medium text-amber sm:text-5xl lg:text-6xl">
                    Available for freelance projects &amp; collaborations.
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-amber/80">
                    Need a business website, portfolio, landing page, full-stack
                    web app, or UI fixes? Reach out directly by email or phone
                    to discuss your project.
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        "Freelance Project Inquiry"
                      )}`}
                      className="inline-flex items-center gap-3 border border-amber bg-amber px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-charcoal transition-colors duration-300 hover:bg-charcoal hover:text-amber"
                    >
                      <MailIcon className="h-4 w-4" />
                      <span>Send an Email</span>
                    </a>
                    <a
                      href={PROFILE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 border border-earth bg-charcoal/70 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-amber transition-colors duration-300 hover:border-amber hover:bg-earth/25"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                    <CopyEmailButton email={PROFILE.email} />
                  </div>
                </div>

                <div className="space-y-6 border-t border-earth/45 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1.5 inline-block font-serif text-2xl text-amber transition-opacity hover:opacity-80"
                    >
                      {PROFILE.email}
                    </a>
                  </div>

                  <div className="border-t border-earth/35 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PROFILE.phoneHref}
                      className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-amber/90 transition-colors hover:text-amber"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>{PROFILE.phone}</span>
                    </a>
                  </div>

                  <div className="border-t border-earth/35 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      GitHub
                    </p>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-amber/90 transition-colors hover:text-amber"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>github.com/paven13</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="border-t border-earth/35 pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-earth">
                      LinkedIn
                    </p>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-amber/90 transition-colors hover:text-amber"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      <span>linkedin.com/in/paven-s</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
