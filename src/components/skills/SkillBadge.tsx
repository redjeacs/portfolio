import React from "react";
import { Skill } from "../../configs/skills"; // Adjust path to your config file

interface SkillBadgeProps {
  skill: Skill;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ skill }) => {
  const IconComponent = skill.icon;

  return (
    <div
      data-skill-badge
      className="card relative flex items-center gap-2 px-3.5 py-2 rounded-xl 
                 bg-zinc-900/90 text-zinc-100 
                 border border-zinc-800/90 
                 shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]
                 backdrop-blur-md select-none will-change-transform"
    >
      <IconComponent className="card-icon w-4 h-4 xl:w-5 xl:h-5 shrink-0 text-emerald-400" />
      <span className="card-title text-[18px] xl:text-sm font-medium tracking-wide whitespace-nowrap">
        {skill.id}
      </span>
    </div>
  );
};
