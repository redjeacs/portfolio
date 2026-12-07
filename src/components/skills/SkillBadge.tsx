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
      className="card relative flex items-center gap-1 p-2 rounded-xl 
                 bg-(--badge-bg)
                 border border-(--badge-border)
                 shadow-(--badge-shadow)
                 backdrop-blur-md select-none will-change-transform"
    >
      <IconComponent className="card-icon w-3 h-3 xl:w-5 xl:h-5 shrink-0 text-(--badge-accent)" />
      <span className="card-title text-[18px] font-bold xl:text-sm tracking-wide whitespace-nowrap">
        {skill.id}
      </span>
    </div>
  );
};
