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
    <div className="flex justify-center cursor-pointer rounded-xl overflow-hidden border-3 border-transparent transition-all duration-300 hover:border-(--highlight)">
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
