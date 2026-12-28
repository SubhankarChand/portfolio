import React from "react";
import { skillsData } from "./utils/skillsData";
import { skillsImage } from "./utils/skillsImage";

const FloatingSkills = () => {
  // Deduplicate defensively so no technology logo appears more than once
  const uniqueSkills = Array.from(new Set(skillsData));

  return (
    <div id="skills-marquee" className="py-10 bg-[#0b1329] border-y border-slate-800/60 mt-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/40">
            Core Tech Stack
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {uniqueSkills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2.5 bg-[#1e293b]/70 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-slate-700/60 hover:border-cyan-400/60 transition-colors duration-200"
            >
              <img
                src={skillsImage(skill)}
                alt={skill}
                className="w-6 h-6 object-contain"
              />
              <span className="text-slate-200 font-medium text-sm whitespace-nowrap">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingSkills;
