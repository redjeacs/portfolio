import watchlistGif from "@/assets/watchlist-demo.gif";
import watchlistImg from "@/assets/watchlist-image.png";
import watchlistImgW from "@/assets/watchlist-image-wide.png";

export interface ProjectConfig {
  id: string;
  translationKey: string;
  image: string;
  imageWide: string;
  gif: string;
  tags: string[];
  github: string;
  demo: string;
}

export const projectsConfig: ProjectConfig[] = [
  {
    id: "watchlist",
    translationKey: "projects.watchlist",
    image: watchlistImg,
    imageWide: watchlistImgW,
    gif: watchlistGif,
    tags: ["Next.js", "TypeScript", "Python", "RAG", "Pinecone", "Tailwind"],
    github: "https://github.com/redjeacs/watchlist",
    demo: "https://watchlist-beta-five.vercel.app/",
  },
  {
    id: "social app",
    translationKey: "projects.social app",
    image: "",
    imageWide: "",
    gif: "",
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
