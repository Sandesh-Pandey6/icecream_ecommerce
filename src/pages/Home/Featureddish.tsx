import type { FC } from "react";
import type { MenuItem } from "../menu/components/data/Menudata";
import MenuCard from "../menu/components/mainmenu/Menucard";
import { MENU } from "../menu/components/data/Menudata";
import { Link } from "react-router-dom";

const Featureddish: FC = () => {
  // you can filter featured later if needed
  const items: MenuItem[] = MENU;

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-5xl font-bold text-black mb-3">Featured Dishes</h2>
        <p className="text-gray-500">
          Discover our most popular and loved dishes
        </p>
        <div className="flex  justify-end items-end gap-4 justify-center flex-wrap">
          <Link to="/menu">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2    rounded-lg text-lg font-semibold transition-all hover:scale-105 shadow-lg">
              View More
            </button>
          </Link>
        </div>
      </div>

      {/* Menu List */}
      {items.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400 text-xl">No dishes available</p>
      )}
    </section>
  );
};

export default Featureddish;
