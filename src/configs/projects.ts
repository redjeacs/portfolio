import watchlistGif from "@/assets/watchlist-demo.gif";

export interface ProjectConfig {
  id: string;
  translationKey: string;
  image: string;
  gif: string;
  tags: string[];
  github: string;
  demo: string;
}

export const projectsConfig: ProjectConfig[] = [
  {
    id: "watchlist",
    translationKey: "projects.watchlist",
    image: "",
    gif: "",
    tags: ["Next.js", "TypeScript", "Python", "RAG", "Pinecone", "Tailwind"],
    github: "https://github.com/redjeacs/watchlist",
    demo: "https://watchlist-beta-five.vercel.app/",
  },
  {
    id: "social app",
    translationKey: "projects.social app",
    image: "",
    gif: watchlistGif,
    tags: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Socket.io",
      "Express",
      "Tailwind",
    ],
    github: "https://github.com/redjeacs/social-app",
    demo: "https://watchlist-beta-five.vercel.app/",
  },
];
