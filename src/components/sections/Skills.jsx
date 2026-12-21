import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skillCategories, skillsData } from "../../data/skillsData";
import { projectsData } from "../../data/projectsData";
import SectionIntro from "../ui/SectionIntro";
import Reveal from "../ui/Reveal";

export default function Skills() {
  const [category, setCategory] = useState("All");
  const [selectedName, setSelectedName] = useState("React");
  const prefersReducedMotion = useReducedMotion();

  const visibleSkills = useMemo(() => {
    if (category === "All") return skillsData;
    return skillsData.filter((s) => s.category === category);
  }, [category]);

  const activeSkill = useMemo(() => {
    return (
      skillsData.find((s) => s.name === selectedName) ||
      visibleSkills[0] ||
      skillsData[0]
    );
  }, [selectedName, visibleSkills]);

  const linkedProjects = useMemo(() => {
    return projectsData.filter((p) => activeSkill.projectIds.includes(p.id));
  }, [activeSkill]);

  const jumpToProject = (id) => {
    const el = document.getElementById(`project-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section id="skills" className="bg-[#F8F7F3] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionIntro
          index="03"
          eyebrow="Technical Stack"
          title="Verified tools mapped to real work."
          description="No arbitrary percentage bars. Select any technology to inspect how it shows up across the projects and coursework in this portfolio."
        />

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {skillCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  const nextList =
                    cat === "All"
                      ? skillsData
                      : skillsData.filter((s) => s.category === cat);
                  if (!nextList.some((s) => s.name === selectedName) && nextList[0]) {
                    setSelectedName(nextList[0].name);
                  }
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#101827] text-[#F8F7F3]"
                    : "bg-[#E8E2D2]/65 text-[#3D4452] hover:bg-[#E8E2D2] hover:text-[#101827]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Stack Index (7 cols) */}
          <Reveal className="lg:col-span-7 border-t border-[#101827]/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-b border-[#101827]/15">
              {visibleSkills.map((skill) => {
                const isSelected = activeSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedName(skill.name)}
                    className={`group flex items-center justify-between gap-3 px-4 py-4 text-left border-b border-[#101827]/12 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#101827] text-[#F8F7F3]"
                        : "hover:bg-[#E8E2D2]/55 text-[#101827]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold truncate">{skill.name}</p>
                      <p
                        className={`text-xs mt-0.5 truncate ${
                          isSelected ? "text-[#B6BCC8]" : "text-[#5C6270]"
                        }`}
                      >
                        {skill.level}
                      </p>
                    </div>
                    <span
                      className={`text-[11px] font-mono px-2.5 py-1 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-[#C4E86B] text-[#101827] font-bold"
                          : "bg-[#E8E2D2] text-[#101827]"
                      }`}
                    >
                      {skill.projectIds.length > 0
                        ? `${skill.projectIds.length} proj`
                        : "Core CS"}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Detail Panel (5 cols — stays in view, never jumps page away!) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="rounded-2xl bg-[#FFFFFF] border border-[#101827]/12 p-6 sm:p-7 space-y-5"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6258E8]">
                    {activeSkill.category} · {activeSkill.level}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#101827] mt-1">
                    {activeSkill.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-[15px] text-[#3D4452] leading-relaxed">
                  {activeSkill.summary}
                </p>

                <div className="pt-4 border-t border-[#101827]/10">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6270] mb-3">
                    {linkedProjects.length > 0
                      ? `Referenced in ${linkedProjects.length} ${linkedProjects.length === 1 ? "project" : "projects"}`
                      : "Coursework & Foundation"}
                  </p>

                  {linkedProjects.length > 0 ? (
                    <ul className="space-y-2">
                      {linkedProjects.map((project) => (
                        <li key={project.id}>
                          <button
                            type="button"
                            onClick={() => jumpToProject(project.id)}
                            className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F8F7F3] hover:bg-[#E8E2D2]/75 border border-[#101827]/10 text-left transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#101827] truncate">
                                {project.title}
                              </p>
                              <p className="text-xs text-[#5C6270] truncate">
                                {project.category}
                              </p>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#6258E8] shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 rounded-xl bg-[#E8E2D2]/55 text-xs text-[#3D4452] leading-relaxed">
                      Developed through Computer Science degree coursework at the University of the Punjab (database modeling, OOP, data structures, and problem-solving labs).
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
