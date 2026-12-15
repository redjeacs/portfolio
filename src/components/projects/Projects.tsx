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
  const total = projectsConfig.length;

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".cards li");
      const total = cards.length;
      if (!total) return;

      const getNavHeight = () => {
        const nav = document.querySelector("nav");
        return nav ? nav.offsetHeight : 120;
      };

      const syncLayout = () => {
        const navH = getNavHeight();
        containerRef.current?.style.setProperty("--nav-h", `${navH}px`);
      };

      syncLayout();

      const spacing = 0.11;

      gsap.set(cards, { xPercent: 400, opacity: 0, scale: 0 });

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

      // Card Centering
      const startTime = 0.5;
      const endTime = (total - 1) * spacing + 0.5;
      const activeDuration = Math.max(endTime - startTime, 0.1);

      tl.time(startTime);

      const scrubTl = gsap.timeline({ paused: true });
      scrubTl.fromTo(
        tl,
        { time: startTime },
        { time: endTime, duration: activeDuration, ease: "none" },
      );

      // Card Snapping & Unpin Last Project
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: () => {
          const nav = document.querySelector("nav");
          return `top ${nav ? nav.offsetHeight : 120}px`;
        },
        end: () => `+=${Math.max(total - 1, 1) * 500}`,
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

      // Horizontal Drag & Scroll Sync
      Draggable.create(".drag-proxy", {
        type: "x",
        trigger: ".cards",
        allowContextMenu: true,
        onPress() {
          this.startScroll = st.scroll();
        },
        onDrag() {
          const dragSpeed = 1.5;
          const targetScroll = gsap.utils.clamp(
            st.start,
            st.end,
            this.startScroll + (this.startX - this.x) * dragSpeed,
          );
          st.scroll(targetScroll);
        },
      });

      let rafId: number;
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      ro.observe(document.body);

      return () => {
        cancelAnimationFrame(rafId);
        ro.disconnect();
      };
    },
    { scope: containerRef },
  );

  const trackHeight = `calc(100vh - var(--nav-h, 120px) + ${Math.max(total - 1, 1) * 500}px)`;

  return (
    <div
      id="projects"
      ref={containerRef}
      style={{ height: trackHeight, scrollMarginTop: "var(--nav-h, 120px)" }}
      className="relative isolate z-0 text-xl md:text-3xl font-bold"
    >
      <div
        style={{
          top: "var(--nav-h, 120px)",
          height: "calc(100vh - var(--nav-h, 120px))",
        }}
        className="sticky w-full flex justify-center items-center overflow-hidden text-xl md:text-3xl font-bold"
      >
        <div className="gallery relative w-full h-full max-h-screen flex items-center justify-center">
          <ul className="cards relative w-full h-full flex items-center justify-center">
            {projectsConfig.map((project) => (
              <li className="card absolute" key={project.id}>
                <div>
                  <img src={project.gif} alt="project image" />
                </div>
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
          <div className="drag-proxy invisible absolute inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
