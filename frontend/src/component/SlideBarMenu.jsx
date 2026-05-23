import {
  Home, Grid, MapPin, Landmark, Trophy, GraduationCap, Briefcase,
  Film, Heart, Calendar, Bell, Cloud, MoreHorizontal, ChevronRight
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Grid, label: "Categories" },
  { icon: MapPin, label: "Local News" },
  { icon: Landmark, label: "Politics" },
  { icon: Trophy, label: "Sports" },
  { icon: GraduationCap, label: "Education" },
  { icon: Briefcase, label: "Business" },
  { icon: Film, label: "Entertainment" },
  { icon: Heart, label: "Health" },
  { icon: Calendar, label: "Events" },
  { icon: Bell, label: "Notices" },
  { icon: Briefcase, label: "Jobs" },
  { icon: Cloud, label: "Weather" },
];

export default function SidebarMenu() {
  return (
    <nav className="w-[180px] shrink-0 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)] pt-2 pb-4">
      <ul className="space-y-0.5 px-2">
        {navItems.map(({ icon: Icon, label, active }) => (
          <li key={label}>
            <a
              href="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon size={18} className={active ? "text-blue-600" : "text-gray-500"} />
              <span>{label}</span>
            </a>
          </li>
        ))}
        <li>
          <a
            href="#"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            <MoreHorizontal size={18} className="text-gray-500" />
            <span>More</span>
            <ChevronRight size={14} className="ml-auto text-gray-400" />
          </a>
        </li>
      </ul>
    </nav>
  );
}
