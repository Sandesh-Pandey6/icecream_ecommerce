import type { FC } from "react";
import { ShoppingCart, Heart } from "lucide-react";
import type { MenuItem } from "../data/Menudata";

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: FC<MenuCardProps> = ({ item }) => {
  const { img, name, dsc, price } = item;

  return (
    <article className="group bg-white rounded-xl border border-gray-700 overflow-hidden transition-all duration-300 hover:border-orange-500 hover:shadow-xl hover:shadow-orange-500/20">
      <div className="flex gap-4 p-4">
        {/* Image */}
        <div className="relative overflow-hidden rounded-lg border border-gray-600 flex-shrink-0">
          <img
            src={img}
            alt={name}
            width={160}
            height={160}
            className="w-40 h-40 object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Wishlist */}
          <button
            type="button"
            className="absolute top-2 right-2 bg-black/60 backdrop-blur p-2 rounded-full text-gray-300 hover:text-red-500 hover:scale-110 transition-all"
            title="Add to wishlist"
          >
            <Heart size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <h4 className="text-lg font-bold text-black mb-1 truncate">
              {name}
            </h4>
            <p className="text-gray-400 text-sm line-clamp-2">{dsc}</p>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-2xl font-extrabold text-orange-500">
              Rs.{price}
            </p>

            {/* Add to Cart */}
            <button
              type="button"
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-all hover:scale-105 active:scale-95 shadow-md shadow-orange-600/30"
            >
              <ShoppingCart size={18} />
              <span className="text-sm font-medium">Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default MenuCard;
