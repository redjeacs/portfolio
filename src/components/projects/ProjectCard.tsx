import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import ProjectPreview from "./ProjectPreview";
import { createPortal } from "react-dom";

export interface ProjectCopy {
  title: string;
  description: string;
}

interface ProjectCardProps {
  config: {
    image: string;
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

  if (!copy) return null;

  const { title, description } = copy;
  const { image, gif, tags, demo, github } = config;

  const isChinese = i18n.language?.startsWith("zh");

  useEffect(() => {
    isOpen
      ? (document.body.style.overflow = "hidden")
      : (document.body.style.overflow = "unset");
  }, [isOpen]);

  return (
    <article className="group max-w-sm w-[80vw] max-h-[80vh] rounded-xl shadow-md overflow-hidden flex flex-col transform transition duration-200 hover:-translate-y-1">
      <div onClick={() => setIsOpen(true)}>
        <ProjectPreview image={image} gif={gif} title={title} />
      </div>
      {isOpen &&
        // Detail Project Card Modal
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-100 flex flex-col overflow-y-auto p-4 bg-transparent"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col w-full h-full max-w-6xl overflow-hidden rounded-2xl bg-(--nav-bg) shadow-2xl border border-(--badge-border)"
            >
              {/* Floating Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close project"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-(--stage-bg) backdrop-blur-md transition hover:bg-(--badge-bg) cursor-pointer"
              >
                ✕
              </button>
              <div className="w-full h-48 overflow-hidden bg-(--nav-bg)">
                <img
                  src={image}
                  alt={`${title} preview`}
                  className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>

              {/* Content Body */}
              <div className="p-5 flex flex-col grow">
                <h3
                  className={`font-semibold mb-2 ${isChinese ? "text-lg tracking-normal" : "text-xl tracking-tight"}`}
                >
                  {title}
                </h3>

                <p
                  className={`leading-relaxed mb-4 grow ${isChinese ? "text-xs tracking-normal" : "text-sm tracking-tight"}`}
                >
                  {description}
                </p>

                {/* Tech Stack Tags */}
                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {config.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 mt-auto">
                  {demo && (
                    <a
                      href={demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-150"
                    >
                      Live Demo
                    </a>
                  )}
                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 px-4 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg transition duration-150"
                    >
                      GitHub
                    </a>
                  )}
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
