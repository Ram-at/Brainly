
import { DeleteIcon } from "./Icons/DeleteIcon";
import { DocumentIcon } from "./Icons/DocumentIcon";
import { ShareIcon } from "./Icons/ShareIcon";

interface CardProps {
  id:string;
  title: string;
  link: string;
  type: "twitter" | "youtube";
  onClick?:()=>void;
  onDelete?:(id:string)=>void;
}

// Utility to convert any YouTube URL to embed format
function getYouTubeEmbedUrl(link: string): string {
  try {
    const url = new URL(link);

    if (url.hostname === "youtu.be") {
      return `https://www.youtube.com/embed${url.pathname}`;
    }

    if (url.hostname.includes("youtube.com")) {
      if (url.pathname.startsWith("/watch")) {
        const v = url.searchParams.get("v");
        return `https://www.youtube.com/embed/${v}`;
      }

      if (url.pathname.startsWith("/shorts/")) {
        return `https://www.youtube.com/embed${url.pathname}`;
      }

      if (url.pathname.startsWith("/embed/")) {
        return link;
      }
    }

    return ""; // fallback
  } catch (e) {
    
    return "";
  }
}

export const Card = ({id, title, link, type , onDelete }: CardProps) => {
    
  

  return (
    <div className="bg-white rounded shadow-md border border-gray-100 p-6 max-w-72 min-h-48 min-w-72">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center">
          <div className="pr-2 text-gray-400">
            <DocumentIcon />
          </div>
          <h3 className="font-semibold">{title}</h3>
        </div>
        <div className="flex items-center">
          <button className="p-2 text-gray-400 hover:text-blue-500"  onClick={() => onDelete?.(id)}>
            
            <DeleteIcon />
          </button>
          <a href={link} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-blue-500">
            <ShareIcon />
          </a>
        </div>
      </div>

      <div className="pt-2">
        {type === "youtube" && (
          <div className="relative w-full pt-[56.25%]">
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={getYouTubeEmbedUrl(link)}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {type === "twitter" && (
          <blockquote className="twitter-tweet">
            <a href={link}></a>
          </blockquote>
        )}
      </div>
    </div>
  );
};
