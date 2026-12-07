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
  const maxScale = 1.3;
  const duration = 0.5;

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const cards = gsap.utils.toArray<HTMLElement>(".card", stage);

      // deterministic skillBadge scattering
      cards.forEach((card, i) => {
        const offsetX = Math.sin(i * 2.1) * 14; // -14px to +14px
        const offsetY = Math.cos(i * 1.7) * 12; // -12px to +12px
        const tilt = Math.sin(i * 3.3) * 3; // -6deg to +6deg

        gsap.set(card, {
          x: offsetX,
          y: offsetY,
          rotation: tilt,
        });
      });

      // quickTo setters for higher performance
      const scaleSetters = cards.map((card) => ({
        x: gsap.quickTo(card, "scaleX", { duration, ease: "power2.out" }),
        y: gsap.quickTo(card, "scaleY", { duration, ease: "power2.out" }),
      }));

      const handleMouseMove = (e: MouseEvent) => {
        const mx = e.clientX;
        const my = e.clientY;

        cards.forEach((card, i) => {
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

          const targetScale = 1 + (maxScale - 1) * p;
          scaleSetters[i].x(targetScale);
          scaleSetters[i].y(targetScale);
        });
      };

      const handleMouseLeave = () => {
        scaleSetters.forEach((setter) => {
          setter.x(1);
          setter.y(1);
        });
      };

      stage.addEventListener("mousemove", handleMouseMove);
      stage.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        stage.removeEventListener("mousemove", handleMouseMove);
        stage.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: stageRef, dependencies: [category] },
  );

  return (
    <div className="flex flex-col cursor-default">
      <h3 className="sm:pl-2 self-center sm:self-auto text-sm md:text-lg font-semibold">
        {t(`skills.categories.${category.translationKey}`)}
      </h3>
      <div className="w-full flex-1 p-3 lg:p-8 rounded-2xl bg-(--stage-bg) border border-(--badge-border) shadow-(--stage-shadow) overflow-visible">
        <div
          ref={stageRef}
          className="stage flex flex-wrap items-center justify-center gap-4 sm:gap-5 min-h-40"
        >
          {category.skills.map((skill) => (
            <SkillBadge key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
};
