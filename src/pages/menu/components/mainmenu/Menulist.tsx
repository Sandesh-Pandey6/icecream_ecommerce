import type { FC } from "react";
import type { MenuItem } from "../data/Menudata";
import MenuCard from "./Menucard";

interface MenuListProps {
  items: MenuItem[];
}

const MenuList: FC<MenuListProps> = ({ items }) => {
  if (!items.length) {
    return (
      <h3 className="text-center text-2xl text-gray-400 font-semibold mt-12">
        No items found
      </h3>
    );
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </section>
  );
};

export default MenuList;
