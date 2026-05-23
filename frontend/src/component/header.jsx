import { Bell, Moon, ChevronDown, Newspaper, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="flex items-center h-16 px-4 gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 min-w-[180px]">
          <div className="bg-red-600 text-white p-1.5 rounded">
            <Newspaper size={20} />
          </div>
          <div className="leading-tight">
            <div className="font-bold text-[13px] text-[#1e293b] tracking-wide">CHAPAGAUN</div>
            <div className="font-bold text-[13px] text-[#1e293b] tracking-wide">NEWS PORTAL</div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-lg mx-auto">
          <div className="relative" style={{ backgroundColor: 'red', borderRadius: '8px', padding: '2px' }}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              placeholder="Search news, topics and keywords..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
            />
          </div>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-3 ml-auto">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell size={20} className="text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Moon size={20} className="text-gray-600" />
          </button>
          <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2 py-1.5 transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold">
              RS
            </div>
            <span className="text-sm font-medium text-gray-700">Rajen Shakya</span>
            <ChevronDown size={14} className="text-gray-500" />
          </button>
        </div>
      </div>
    </header>
  );
}
