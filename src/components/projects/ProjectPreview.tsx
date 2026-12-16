import { Loader } from "lucide-react";
import { useState } from "react";

interface PreviewProps {
  image: string;
  gif: string;
  title: string;
}

const ProjectPreview = ({ image, gif, title }: PreviewProps) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div className="flex justify-center cursor-pointer rounded-lg overflow-hidden border-2 border-transparent transition-all duration-300 hover:border-sky-400 hover:shadow-[0_0_15px_rgba(56,189,248,0.6)]">
      {gif ? (
        <img
          src={isHovered ? gif : image}
          alt={`${title} placeholder`}
          className="object-cover"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        ></img>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default ProjectPreview;
