import { useTranslation } from "react-i18next";
import ProjectCard, { ProjectCopy } from "./ProjectCard";
import { projectsConfig } from "../../configs/projects";
import gsap from "gsap";
import { ScrollTrigger, Draggable } from "gsap/all";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, Draggable);

export default function Projects() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".cards li");
      const total = cards.length;
      if (!total) return;

      const spacing = 0.1;

      // 1. Start all cards off-screen to the right
      gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0 });

      // 2. Build a finite timeline so Card 0 starts centered and the last card ends centered
      const tl = gsap.timeline({ paused: true });

      cards.forEach((card, i) => {
        const cardTl = gsap.timeline();
        cardTl
          .fromTo(
            card,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              zIndex: 100,
              duration: 0.5,
              yoyo: true,
              repeat: 1,
              ease: "power1.in",
              immediateRender: false,
            },
          )
          .fromTo(
            card,
            { xPercent: 400 },
            {
              xPercent: -400,
              duration: 1,
              ease: "none",
              immediateRender: false,
            },
            0,
          );

        tl.add(cardTl, i * spacing);
      });

      // Trim the timeline to start with Card 0 centered (0.5) and end with the last card centered
      const startTime = 0.5;
      const endTime = (total - 1) * spacing + 0.5;
      const activeDuration = Math.max(endTime - startTime, 0.1);

      // Set initial frame immediately so Card 0 is visible before scrolling
      tl.time(startTime);

      const scrubTl = gsap.timeline({ paused: true });
      scrubTl.fromTo(
        tl,
        { time: startTime },
        { time: endTime, duration: activeDuration, ease: "none" },
      );

      // 3. Pin & scrub vertically, automatically unpinning after the last card
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: () => `+=${Math.max(total - 1, 1) * 500}`,
        pin: ".gallery",
        scrub: 0.5,
        animation: scrubTl,
        snap:
          total > 1
            ? {
                snapTo: 1 / (total - 1),
                duration: { min: 0.2, max: 0.4 },
                delay: 0.1,
                ease: "power2.out",
              }
            : undefined,
      });

      // 4. Sync horizontal drag directly with page scroll
      let startScroll = 0;

      Draggable.create(".drag-proxy", {
        type: "x",
        trigger: ".cards",
        onPress() {
          startScroll = st.scroll();
        },
        onDrag() {
          const dragSpeed = 1.5;
          const targetScroll = gsap.utils.clamp(
            st.start,
            st.end,
            startScroll + (this.startX - this.x) * dragSpeed,
          );
          st.scroll(targetScroll);
        },
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} id="projects" className="relative w-full">
      <div className="gallery relative w-full h-screen overflow-hidden flex justify-center items-center">
        <ul className="cards relative w-56 aspect-[9/16] cursor-grab active:cursor-grabbing select-none">
          {projectsConfig.map((project) => (
            <li
              key={project.id}
              className="absolute inset-0 rounded-xl list-none"
            >
              <ProjectCard
                config={project}
                copy={
                  t(project.translationKey, {
                    returnObjects: true,
                  }) as ProjectCopy
                }
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="drag-proxy invisible absolute" />
    </div>
  );
}
