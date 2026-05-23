import { Eye } from "lucide-react";
import { useLocation } from "wouter";

export default function TopNewsCard() {
  const [, setLocation] = useLocation();

  return (
    <div
      className="relative rounded-2xl overflow-hidden h-full min-h-[320px] cursor-pointer"
      style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.10)" }}
      onClick={() => setLocation('/article')}
    >
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?w=900&auto=format&fit=crop&q=80"
        alt="Road expansion in Chapagaun"
        className="absolute inset-0 w-full h-full object-cover"
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
      {/* Fallback gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* BREAKING badge */}
      <div className="absolute top-4 left-4">
        <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded tracking-wider uppercase">
          BREAKING
        </span>
      </div>

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
        <h2
          className="font-bold text-white mb-2 leading-tight"
          style={{ fontSize: 22 }}
        >
          Road Expansion Work Begins in Chapagaun
        </h2>
        <p className="text-gray-200 text-sm mb-3 leading-relaxed line-clamp-2">
          The road expansion work from Chapagaun Bus Park to Thankot has officially begun.
        </p>
        <div className="flex items-center gap-1.5 text-gray-300 text-xs">
          <span>May 20, 2025</span>
          <span className="text-gray-400">·</span>
          <span>2 hours ago</span>
          <span className="text-gray-400">·</span>
          <Eye size={12} className="inline" />
          <span>12k views</span>
        </div>
      </div>
    </div>
  );
}
