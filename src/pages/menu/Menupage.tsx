import { useState } from "react";
import MenuList from "./components/mainmenu/Menulist";
import Sidebar from "./components/sidebar/Sidebar";
import { MENU, type MenuItem } from "./components/data/Menudata";

const MenuPage = () => {
  const [category, setCategory] = useState("MENU");
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState(500);
  const [sort, setSort] = useState<"asc" | "desc">("asc");

  const filteredMenu: MenuItem[] = MENU.filter((item) => {
    const categoryMatch = category === "MENU" || item.category === category;

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.flavour.toLowerCase().includes(search.toLowerCase());

    const priceMatch = item.price <= priceRange;

    return categoryMatch && searchMatch && priceMatch;
  }).sort((a, b) => (sort === "asc" ? a.price - b.price : b.price - a.price));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl  flex justify-center item-center font-bold text-gray-800 mb-6">
          Our Menu
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <Sidebar
            activeCategory={category}
            onCategoryChange={setCategory}
            onSearchChange={setSearch}
            priceRange={priceRange}
            onPriceChange={setPriceRange}
            onSortChange={setSort}
          />

          <div className="lg:col-span-3">
            <MenuList items={filteredMenu} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
