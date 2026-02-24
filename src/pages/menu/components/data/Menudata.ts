export type MenuItem = {
  id: string;
  img: string;
  name: string;
  dsc: string;
  price: number;
  rate: number;
  category: string;
  flavour: string;
};

export const MENU: MenuItem[] = [
  {
    id: "chocolate-delight",
    img: "https://images.unsplash.com/photo-1516559828984-fb3b99548b21?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Chocolate Delight",
    dsc: "Rich and creamy chocolate ice cream made with premium cocoa",
    price: 6.99,
    rate: 5,
    category: "CLASSIC",
    flavour: "Chocolate",
  },
  {
    id: "vanilla-bean",
    img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Vanilla Bean",
    dsc: "Smooth vanilla ice cream with real vanilla bean specks",
    price: 5.99,
    rate: 4,
    category: "CLASSIC",
    flavour: "Vanilla",
  },
  {
    id: "strawberry-swish",
    img: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Strawberry Swish",
    dsc: "Fresh strawberry ice cream with fruity swirls",
    price: 6.49,
    rate: 4,
    category: "FRUITY",
    flavour: "Strawberry",
  },
  {
    id: "mint-choco-chip",
    img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    name: "Mint Choco Chip",
    dsc: "Refreshing mint ice cream loaded with dark chocolate chips",
    price: 6.99,
    rate: 5,
    category: "SPECIAL",
    flavour: "Mint Chocolate",
  },
];
export const CATEGORIES: string[] = [
  "MENU",
  "CLASSIC",
  "FRUITY",
  "SPECIAL",
  "GELATO",
  "SORBET",
];
