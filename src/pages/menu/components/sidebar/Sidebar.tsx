import type { ChangeEvent, FC } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "../data/Menudata";

interface SidebarProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onSearchChange: (value: string) => void;
  priceRange: number;
  onPriceChange: (value: number) => void;
  onSortChange: (value: "asc" | "desc") => void;
}

const Sidebar: FC<SidebarProps> = ({
  activeCategory,
  onCategoryChange,
  onSearchChange,
  priceRange,
  onPriceChange,
  onSortChange,
}) => {
  return (
    <aside className="bg-white rounded-xl shadow-lg p-6 h-fit sticky top-6 border border-gray-200">
      {/* 🔍 Search (Name + Flavour) */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="Search by name or flavour..."
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onSearchChange(e.target.value)
          }
          className="w-full pl-4 pr-12 py-3 bg-gray-50 text-gray-800 placeholder-gray-400 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
        />

        <Search
          size={18}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
        />
      </div>

      {/* 💰 Price Range */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
            <SlidersHorizontal size={16} />
            Price range
          </h4>
          <span className="text-orange-600 font-bold">${priceRange}</span>
        </div>

        <input
          type="range"
          min={0}
          max={500}
          step={5}
          value={priceRange}
          onChange={(e) => onPriceChange(Number(e.target.value))}
          className="w-full accent-orange-500"
        />
      </div>

      {/* 🔃 Sort */}
      <div className="mb-6">
        <select
          onChange={(e) => onSortChange(e.target.value as "asc" | "desc")}
          className="w-full bg-gray-50 text-gray-800 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
        >
          <option value="asc">Price: Low to High</option>
          <option value="desc">Price: High to Low</option>
        </select>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-6"></div>

      {/* Categories */}
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        Browse by categories
      </h3>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeCategory === cat
                ? "bg-orange-500 text-white shadow-md scale-105"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
