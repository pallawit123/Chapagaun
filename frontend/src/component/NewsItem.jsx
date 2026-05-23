import { Eye } from "lucide-react";
import { useLocation } from "wouter";

export default function NewsItem({ id, title, timeAgo, views, date, imageUrl }) {
  const [, setLocation] = useLocation();

  return (
    <div 
      className="flex gap-3 py-3 border-b border-gray-100 last:border-0 cursor-pointer group"
      onClick={() => setLocation(`/article/${id}`)}
    >
      <div className="shrink-0 w-20 h-16 rounded-lg overflow-hidden bg-gray-200">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background = "#e2e8f0";
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 leading-snug mb-1.5 group-hover:text-blue-700 transition-colors line-clamp-2">
          {title}
        </p>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          {date && <><span>{date}</span><span>·</span></>}
          {timeAgo && <span>{timeAgo}</span>}
          {timeAgo && <span>·</span>}
          <Eye size={11} />
          <span>{views}</span>
        </div>
      </div>
    </div>
  );
}
