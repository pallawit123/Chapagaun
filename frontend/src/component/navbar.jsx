import TopNewsCard from "./TopNewsCard";
import LatestNewsList from "./LatestNewsList";
import { MapPin, Landmark, Trophy, GraduationCap, Calendar, ChevronDown } from "lucide-react";

const tabs = ["Top News", "Local News", "Politics", "Sports", "Entertainment"];

const categoryCards = [
  { icon: MapPin, label: "Local News", count: 120, color: "bg-red-50 text-red-600" },
  { icon: Landmark, label: "Politics", count: 80, color: "bg-blue-50 text-blue-600" },
  { icon: Trophy, label: "Sports", count: 95, color: "bg-orange-50 text-orange-600" },
  { icon: GraduationCap, label: "Education", count: 65, color: "bg-purple-50 text-purple-600" },
  { icon: Calendar, label: "Events", count: 55, color: "bg-green-50 text-green-600" },
];

export default function HomePage() {
  return (
    <div className="flex-1 p-4 max-w-5xl">
      {/* Category Tab Strip */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="bg-red-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full cursor-pointer">
          Top News
        </span>
        {tabs.slice(1).map((tab) => (
          <a
            key={tab}
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 px-2 py-1.5 rounded-full hover:bg-gray-100 transition-colors"
          >
            {tab}
          </a>
        ))}
        <button className="flex items-center gap-0.5 text-sm font-medium text-gray-600 hover:text-gray-900 px-2 py-1.5 rounded-full hover:bg-gray-100 transition-colors">
          More <ChevronDown size={14} />
        </button>
      </div>

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4 mb-4">
        <TopNewsCard />
        <LatestNewsList />
      </div>

      {/* Category Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categoryCards.map(({ icon: Icon, label, count, color }) => (
          <a
            key={label}
            href="#"
            className="bg-white rounded-xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition-shadow cursor-pointer group"
            style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={20} />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">
                {label}
              </p>
              <p className="text-xs text-gray-500">{count} News</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
