import React from "react";
import { ArrowUpRight, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { projectsData } from "../../data/projectsData";
import SectionIntro from "../ui/SectionIntro";
import Reveal from "../ui/Reveal";
import ModalFallbackPreview from "../ui/ModalFallbackPreview";

function BrowserPreview({ project, dark = false }) {
  const primaryUrl = project.links.find((l) => l.primary)?.url || project.links[0]?.url;

  return (
    <a
      href={primaryUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} live deployment`}
      className={`group block rounded-2xl overflow-hidden border transition-transform duration-300 ease-out hover:-translate-y-1 ${
        dark
          ? "border-[#F8F7F3]/15 bg-[#182235] project-frame-dark"
          : "border-[#101827]/12 bg-[#FFFFFF] project-frame"
      }`}
    >
      {/* Clean browser bar */}
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b ${
          dark
            ? "bg-[#0D1420] border-[#F8F7F3]/10 text-[#9CA3AF]"
            : "bg-[#F1EDE2] border-[#101827]/10 text-[#5C6270]"
        }`}
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className={`w-2.5 h-2.5 rounded-full ${dark ? "bg-[#F8F7F3]/20" : "bg-[#101827]/15"}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${dark ? "bg-[#F8F7F3]/20" : "bg-[#101827]/15"}`} />
          <span className="w-2.5 h-2.5 rounded-full bg-[#C4E86B]" />
        </div>
        <span className="font-mono text-[11px] truncate">{project.domainLabel}</span>
        <ArrowUpRight
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            dark ? "text-[#C4E86B]" : "text-[#6258E8]"
          }`}
          aria-hidden="true"
        />
      </div>

      {/* Real Screenshot */}
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#101827]/5">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt}
          loading="lazy"
          decoding="async"
          width={1280}
          height={800}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      </div>
    </a>
  );
}

function TechTags({ tech, dark = false }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
      {tech.map((item) => (
        <li
          key={item}
          className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
            dark
              ? "bg-[#F8F7F3]/6 text-[#D4D8E0] border-[#F8F7F3]/12"
              : "bg-[#E8E2D2]/65 text-[#101827] border-[#101827]/10"
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function LinkButtons({ links, dark = false }) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      {links.map((link) => {
        const isPrimary = link.primary;
        return (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-bold transition-colors ${
              isPrimary
                ? dark
                  ? "bg-[#C4E86B] hover:bg-[#B1D952] text-[#101827]"
                  : "bg-[#101827] hover:bg-[#6258E8] text-[#F8F7F3]"
                : dark
                  ? "border border-[#F8F7F3]/22 hover:border-[#C4E86B] text-[#F8F7F3] hover:text-[#C4E86B]"
                  : "border border-[#101827]/20 hover:border-[#6258E8] text-[#101827] hover:text-[#6258E8]"
            }`}
          >
            <span>{link.label}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function StatusPill({ status, dark = false }) {
  const isUnavailable = status === "Unavailable";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
        isUnavailable
          ? "bg-[#6258E8]/18 text-[#C4E86B] border border-[#6258E8]/40"
          : dark
            ? "bg-[#C4E86B]/14 text-[#C4E86B] border border-[#C4E86B]/30"
            : "bg-[#101827]/6 text-[#101827] border border-[#101827]/12"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isUnavailable ? "bg-[#F59E0B]" : dark ? "bg-[#C4E86B]" : "bg-[#6258E8]"
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function VerificationNote({ note, dark = false }) {
  if (!note) return null;
  return (
    <div
      className={`flex items-start gap-2.5 p-3.5 rounded-xl text-xs leading-relaxed border ${
        dark
          ? "bg-[#F8F7F3]/6 border-[#F8F7F3]/12 text-[#C7CCD6]"
          : "bg-[#E8E2D2]/55 border-[#101827]/10 text-[#3D4452]"
      }`}
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 ${dark ? "text-[#C4E86B]" : "text-[#6258E8]"}`}
        aria-hidden="true"
      />
      <span>{note}</span>
    </div>
  );
}

export default function Projects() {
  const [nawaz, bhaitak, keithston, qrAlert, skye, calculator, modal] = projectsData;

  return (
    <section id="projects" className="bg-[#F8F7F3] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionIntro
          index="01"
          eyebrow="Selected Work"
          title="Seven projects, documented from live inspection."
          description="Every description, link, and technology tag below reflects what was directly verified on each deployment—including honest notes where an endpoint or app is currently unavailable."
          aside={
            <div className="text-xs text-[#5C6270] font-medium px-3.5 py-2 rounded-full bg-[#E8E2D2]/70 border border-[#101827]/10">
              All 7 project groups · Grouped live URLs
            </div>
          }
        />

        {/* PROJECT 01: Nawaz & Sons — Lead Editorial Split */}
        <Reveal>
          <article
            id={`project-${nawaz.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 sm:pb-20 border-b border-[#101827]/12"
          >
            <div className="lg:col-span-7">
              <BrowserPreview project={nawaz} />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-[#6258E8]">
                  PROJECT {nawaz.index}
                </span>
                <span className="text-[#777B86]" aria-hidden="true">·</span>
                <span className="text-xs font-semibold text-[#5C6270]">{nawaz.category}</span>
                <StatusPill status={nawaz.status} />
              </div>

              <div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#101827]">
                  {nawaz.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#6258E8]">{nawaz.subtitle}</p>
              </div>

              <p className="text-[15px] text-[#3D4452] leading-relaxed">{nawaz.description}</p>

              <ul className="space-y-2 text-sm text-[#3D4452]">
                {nawaz.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6258E8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <TechTags tech={nawaz.tech} />
              <LinkButtons links={nawaz.links} />
            </div>
          </article>
        </Reveal>

        {/* PROJECT 02: Bhaitak — Inverted Midnight Navy Feature Band */}
        <Reveal className="my-16 sm:my-20">
          <article
            id={`project-${bhaitak.id}`}
            className="rounded-[2rem] bg-[#101827] text-[#F8F7F3] p-6 sm:p-10 lg:p-12 bg-drafting-dark overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#C4E86B]">
                    PROJECT {bhaitak.index}
                  </span>
                  <span className="text-[#9CA3AF]" aria-hidden="true">·</span>
                  <span className="text-xs font-semibold text-[#B6BCC8]">{bhaitak.category}</span>
                  <StatusPill status={bhaitak.status} dark />
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#F8F7F3]">
                    {bhaitak.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#C4E86B]">{bhaitak.subtitle}</p>
                </div>

                <p className="text-[15px] text-[#C7CCD6] leading-relaxed">{bhaitak.description}</p>

                <ul className="space-y-2 text-sm text-[#D4D8E0]">
                  {bhaitak.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C4E86B] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <VerificationNote note={bhaitak.statusNote} dark />
                <TechTags tech={bhaitak.tech} dark />
                <LinkButtons links={bhaitak.links} dark />
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <BrowserPreview project={bhaitak} dark />
              </div>
            </div>
          </article>
        </Reveal>

        {/* PROJECT 03: Keithston Bakery — Dual Implementation Editorial Band */}
        <Reveal>
          <article
            id={`project-${keithston.id}`}
            className="rounded-[2rem] bg-[#E8E2D2]/65 border border-[#101827]/10 p-6 sm:p-10 lg:p-12 mb-16 sm:mb-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-6">
                <BrowserPreview project={keithston} />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#6258E8]">
                    PROJECT {keithston.index}
                  </span>
                  <span className="text-[#777B86]" aria-hidden="true">·</span>
                  <span className="text-xs font-semibold text-[#4B5262]">{keithston.category}</span>
                  <StatusPill status={keithston.status} />
                </div>

                <div>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#101827]">
                    {keithston.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#4B5262]">{keithston.subtitle}</p>
                </div>

                <p className="text-[15px] text-[#3D4452] leading-relaxed">{keithston.description}</p>

                {/* Two Deployment Comparison Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#101827]/10">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#5C6270]">
                      Deployment A
                    </p>
                    <p className="font-display text-base font-bold text-[#101827] mt-0.5">
                      Original Version
                    </p>
                    <p className="text-xs text-[#4B5262] mt-1 font-mono truncate">
                      keithston-bakery-five.vercel.app
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8F7F3] border border-[#101827]/10">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6258E8]">
                      Deployment B
                    </p>
                    <p className="font-display text-base font-bold text-[#101827] mt-0.5">
                      React Version
                    </p>
                    <p className="text-xs text-[#4B5262] mt-1 font-mono truncate">
                      keithston-bakery-cr7u.vercel.app
                    </p>
                  </div>
                </div>

                <VerificationNote note={keithston.statusNote} />
                <TechTags tech={keithston.tech} />
                <LinkButtons links={keithston.links} />
              </div>
            </div>
          </article>
        </Reveal>

        {/* PROJECT 04: QR Vehicle Alert — Asymmetric 7/5 Spotlight */}
        <Reveal>
          <article
            id={`project-${qrAlert.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 sm:pb-20 border-b border-[#101827]/12"
          >
            <div className="lg:col-span-7">
              <BrowserPreview project={qrAlert} />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-[#6258E8]">
                  PROJECT {qrAlert.index}
                </span>
                <span className="text-[#777B86]" aria-hidden="true">·</span>
                <span className="text-xs font-semibold text-[#5C6270]">{qrAlert.category}</span>
                <StatusPill status={qrAlert.status} />
              </div>

              <div>
                <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#101827]">
                  {qrAlert.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#6258E8]">{qrAlert.subtitle}</p>
              </div>

              <p className="text-[15px] text-[#3D4452] leading-relaxed">{qrAlert.description}</p>

              <ul className="space-y-2 text-sm text-[#3D4452]">
                {qrAlert.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6258E8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <TechTags tech={qrAlert.tech} />
              <LinkButtons links={qrAlert.links} />
            </div>
          </article>
        </Reveal>

        {/* PROJECT 05: SKYE — Reversed 5/7 Spotlight */}
        <Reveal>
          <article
            id={`project-${skye.id}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-16 sm:py-20 border-b border-[#101827]/12"
          >
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-xs font-bold tracking-[0.14em] text-[#6258E8]">
                  PROJECT {skye.index}
                </span>
                <span className="text-[#777B86]" aria-hidden="true">·</span>
                <span className="text-xs font-semibold text-[#5C6270]">{skye.category}</span>
                <StatusPill status={skye.status} />
              </div>

              <div>
                <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#101827]">
                  {skye.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#6258E8]">{skye.subtitle}</p>
              </div>

              <p className="text-[15px] text-[#3D4452] leading-relaxed">{skye.description}</p>

              <ul className="space-y-2 text-sm text-[#3D4452]">
                {skye.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6258E8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <VerificationNote note={skye.statusNote} />
              <TechTags tech={skye.tech} />
              <LinkButtons links={skye.links} />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <BrowserPreview project={skye} />
            </div>
          </article>
        </Reveal>

        {/* PROJECTS 06 & 07: Paired Streamlit Applications Row */}
        <div className="pt-16 sm:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* 06: Scientific Calculator (7 cols) */}
          <Reveal className="lg:col-span-7 flex">
            <article
              id={`project-${calculator.id}`}
              className="flex flex-col justify-between w-full rounded-[1.75rem] bg-[#FFFFFF] border border-[#101827]/12 p-6 sm:p-8"
            >
              <div className="space-y-5">
                <BrowserPreview project={calculator} />

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#6258E8]">
                    PROJECT {calculator.index}
                  </span>
                  <span className="text-[#777B86]" aria-hidden="true">·</span>
                  <span className="text-xs font-semibold text-[#5C6270]">{calculator.category}</span>
                  <StatusPill status={calculator.status} />
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#101827]">
                    {calculator.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#6258E8]">{calculator.subtitle}</p>
                </div>

                <p className="text-[15px] text-[#3D4452] leading-relaxed">{calculator.description}</p>

                <ul className="space-y-1.5 text-sm text-[#3D4452]">
                  {calculator.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6258E8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#101827]/10 flex flex-wrap items-center justify-between gap-4">
                <TechTags tech={calculator.tech} />
                <LinkButtons links={calculator.links} />
              </div>
            </article>
          </Reveal>

          {/* 07: Modal (5 cols — Honest Navy Fallback Card) */}
          <Reveal delay={0.08} className="lg:col-span-5 flex">
            <article
              id={`project-${modal.id}`}
              className="flex flex-col justify-between w-full rounded-[1.75rem] bg-[#101827] text-[#F8F7F3] p-6 sm:p-8"
            >
              <div className="space-y-5">
                <ModalFallbackPreview domainLabel={modal.domainLabel} />

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[#C4E86B]">
                    PROJECT {modal.index}
                  </span>
                  <span className="text-[#9CA3AF]" aria-hidden="true">·</span>
                  <span className="text-xs font-semibold text-[#B6BCC8]">{modal.category}</span>
                  <StatusPill status={modal.status} dark />
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#F8F7F3]">
                    {modal.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#C4E86B]">{modal.subtitle}</p>
                </div>

                <p className="text-[15px] text-[#C7CCD6] leading-relaxed">{modal.description}</p>

                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8F7F3]/6 border border-[#F8F7F3]/12 text-xs text-[#C7CCD6] leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{modal.statusNote}</span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F8F7F3]/12 flex flex-wrap items-center justify-between gap-4">
                <TechTags tech={modal.tech} dark />
                <LinkButtons links={modal.links} dark />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
