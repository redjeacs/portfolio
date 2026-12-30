import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ProjectPreview from "./ProjectPreview";

export interface ProjectCopy {
  title: string;
  description: string;
}

interface ProjectCardProps {
  config: {
    image: string;
    imageWide: string;
    gif: string;
    tags: string[];
    github: string;
    demo: string;
  };
  copy: ProjectCopy;
}

const ProjectCard = ({ config, copy }: ProjectCardProps) => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!copy) return null;

  const { title, description } = copy;
  const { image, imageWide, gif, tags, demo, github } = config;
  const isChinese = i18n.language?.startsWith("zh");

  // Ignore clicks if the user was dragging/swiping the GSAP carousel
  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!pointerStart.current) return;
    const dx = Math.abs(e.clientX - pointerStart.current.x);
    const dy = Math.abs(e.clientY - pointerStart.current.y);
    pointerStart.current = null;

    if (dx < 6 && dy < 6) {
      setIsOpen(true);
    }
  };

  return (
    <article className="group shrink-0 w-[82vw] sm:w-80 md:w-96 rounded-xl shadow-md overflow-hidden flex flex-col transition duration-200 hover:-translate-y-1">
      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <ProjectPreview image={image} gif={gif} title={title} />
      </button>

      {isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setIsOpen(false)}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overscroll-contain"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative grid grid-rows-[2fr_3fr] w-full max-w-2xl h-[80vh] overflow-hidden rounded-2xl bg-(--nav-bg) shadow-2xl border border-(--badge-border)"
            >
              {/* Floating Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close project"
                className="absolute top-1 right-1 sm:top-2 sm:right-2 text-xs md:text-md lg:text-lg z-10 flex h-5 w-5 md:h-6 md:w-6 lg:w-8 lg:h-8 items-center justify-center rounded-full bg-(--stage-bg) backdrop-blur-md transition hover:bg-(--badge-bg) cursor-pointer"
              >
                ✕
              </button>

              {/* Media Section */}
              <div className="relative w-full h-full min-h-0 overflow-hidden bg-(--nav-bg)">
                <picture>
                  {image && (
                    <source media="(max-width: 639px)" srcSet={image} />
                  )}
                  <img
                    src={imageWide || image}
                    alt={`${title} preview`}
                    className="absolute inset-0 w-full h-full object-fit"
                  />
                </picture>
              </div>

              <div className="min-h-0 overflow-y-auto overscroll-contain">
                <div className="min-h-full p-2 md:p-5 flex flex-col">
                  <h3
                    id="project-modal-title"
                    className={`font-semibold mb-2 pr-8 ${
                      isChinese
                        ? "text-md sm:text-lg tracking-normal"
                        : "text-lg sm:text-xl tracking-tight"
                    }`}
                  >
                    {title}
                  </h3>

                  <p
                    className={`leading-relaxed mb-5 grow ${
                      isChinese
                        ? "text-[16px] tracking-normal"
                        : "text-[16px] lg:text-base tracking-tight"
                    }`}
                  >
                    {description}
                  </p>

                  {/* Tech Stack Tags */}
                  {tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-6">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-(--badge-bg) border border-(--badge-border) text-[14px] md:text-md font-medium px-1.5 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 mt-auto">
                    {demo && (
                      <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-1.5 py-2 text-[20px] md:text-md font-medium whitespace-nowrap text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-150"
                      >
                        Live Demo
                      </a>
                    )}
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center px-1.5 py-2 text-[20px] md:text-md font-medium whitespace-nowrap text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg transition duration-150"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </article>
  );
};

export default ProjectCard;
