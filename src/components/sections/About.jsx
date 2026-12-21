import React from "react";
import { GraduationCap, Briefcase, Award, ShieldCheck } from "lucide-react";
import { profileData } from "../../data/profileData";
import SectionIntro from "../ui/SectionIntro";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#E8E2D2] py-20 sm:py-28 border-y border-[#101827]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionIntro
          index="02"
          eyebrow="About & Background"
          title="Learning computer science by shipping real interfaces."
          description="Grounded in BSCS coursework at the University of the Punjab, practical web development training, and hands-on frontend work."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Human Narrative (5 cols) */}
          <Reveal className="lg:col-span-5 space-y-5">
            <p className="font-display text-xl sm:text-2xl font-semibold text-[#101827] leading-[1.4] tracking-[-0.015em]">
              {profileData.aboutLead}
            </p>
            {profileData.aboutBody.map((para, i) => (
              <p key={i} className="text-[15px] text-[#3D4452] leading-[1.75]">
                {para}
              </p>
            ))}

            {/* Verified Internship Callout */}
            {profileData.experience.map((exp) => (
              <div
                key={exp.company}
                className="mt-6 p-6 rounded-2xl bg-[#101827] text-[#F8F7F3] space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C4E86B]">
                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    {exp.status}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">{exp.location}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#F8F7F3]">{exp.role}</h3>
                <p className="text-sm font-semibold text-[#C4E86B]">{exp.company}</p>
                <p className="text-sm text-[#C7CCD6] leading-relaxed pt-1">{exp.details}</p>
              </div>
            ))}
          </Reveal>

          {/* Education & Certifications Timeline (7 cols) */}
          <div className="lg:col-span-7 space-y-10">
            {/* Education */}
            <Reveal>
              <div className="flex items-center gap-2.5 mb-5">
                <GraduationCap className="w-4 h-4 text-[#6258E8]" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#101827]">
                  Education
                </h3>
              </div>

              <div className="border-t border-[#101827]/15 divide-y divide-[#101827]/15">
                {profileData.education.map((edu) => (
                  <div key={edu.degree} className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1 max-w-lg">
                      <h4 className="font-display text-lg font-bold text-[#101827]">
                        {edu.degree}
                      </h4>
                      <p className="text-sm font-semibold text-[#6258E8]">
                        {edu.institution}
                      </p>
                      <p className="text-sm text-[#3D4452] leading-relaxed pt-1">
                        {edu.details}
                      </p>
                    </div>
                    <span className="shrink-0 self-start text-xs font-semibold px-3 py-1 rounded-full bg-[#F8F7F3] text-[#101827] border border-[#101827]/12">
                      {edu.period}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Verified Certifications */}
            <Reveal delay={0.08}>
              <div className="flex items-center gap-2.5 mb-5">
                <Award className="w-4 h-4 text-[#6258E8]" aria-hidden="true" />
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#101827]">
                  Verified Certifications
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 rounded-2xl bg-[#F8F7F3] border border-[#101827]/12 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#101827] bg-[#E8E2D2] px-2.5 py-0.5 rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#6258E8]" aria-hidden="true" />
                          {cert.badge}
                        </span>
                        <span className="font-mono text-xs text-[#5C6270]">{cert.year}</span>
                      </div>
                      <h4 className="font-display text-base font-bold text-[#101827] leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-semibold text-[#6258E8]">{cert.issuer}</p>
                    </div>
                    <p className="text-xs text-[#4B5262] leading-relaxed">{cert.details}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
