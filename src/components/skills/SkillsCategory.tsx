import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SkillsList } from "../../configs/skills";
import { SkillBadge } from "./SkillBadge";
import { useTranslation } from "react-i18next";

interface SkillsCategoryProps {
  category: SkillsList;
}

export const SkillsCategory: React.FC<SkillsCategoryProps> = ({ category }) => {
  const { t } = useTranslation();
  const stageRef = useRef<HTMLDivElement>(null);

  const radius = 200;
  const maxScale = 2.5;
  const duration = 0.5;

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const cards = gsap.utils.toArray<HTMLElement>(".card", stage);

      const handleMouseMove = (e: MouseEvent) => {
        const mx = e.clientX;
        const my = e.clientY;

        cards.forEach((card) => {
          const r = card.getBoundingClientRect();
          const d = Math.hypot(
            mx - (r.left + r.width / 2),
            my - (r.top + r.height / 2),
          );
          const p = gsap.utils.clamp(
            0,
            1,
            gsap.utils.mapRange(0, radius, 1, 0, d),
          );

          gsap.to(card, {
            scale: 1 + (maxScale - 1) * p,
            duration: duration,
            overwrite: true,
            ease: "power2.out",
          });
        });
      };

      const handleMouseLeave = (e: MouseEvent) => {
        cards.forEach((card) => {
          gsap.to(card, {
            scale: 1,
            duration: duration * 2,
            overwrite: true,
            ease: "power2.out",
          });
        });
      };

      stage.addEventListener("mousemove", handleMouseMove);
      stage.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        stage.removeEventListener("mousemove", handleMouseMove);
        stage.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: stageRef },
  );

  return (
    <div className="flex flex-col cursor-default">
      <h3 className="text-sm md:text-lg font-semibold">
        {t(`skills.categories.${category.translationKey}`)}
      </h3>
      <div
        style={{ perspective: "800px" }}
        className="p-2 lg:p-5 max-w-94 rounded-xl border shadow-sm"
      >
        <div ref={stageRef} className="stage">
          <div className="grid">
            {category.skills.map((skill) => (
              <SkillBadge key={skill.id} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
