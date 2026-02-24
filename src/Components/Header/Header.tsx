import { useState } from "react";
import { Search, ShoppingCart, User, Menu, X, Heart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function EcommerceNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount] = useState(3);

  const navLinks = [
    { name: "Home", path: "/home" },

    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Menu", path: "/menu" },
  ];

  return (
    <nav className="bg-white shadow-md sticky ">
      {/* Top Bar */}
      <div className="bg-black text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <p>Free shipping on orders over $50</p>
          <div className="flex gap-4">
            <button className="hover:text-gray-300">Track Order</button>
            <button className="hover:text-gray-300">Help</button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="w-7xl mx-auto px-2">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center ">
            <Link to="/" className="flex items-center">
              <img
                src="https://purepng.com/public/uploads/large/purepng.com-ice-creamice-creamcreamfrozensweet-1411527617895aiuhx.png"
                alt="Logo"
                className="h-auto w-20 mr-2"
              />
              <h1 className="text-2xl font-bold">RollAura</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `font-medium transition-colors ${
                    isActive
                      ? "text-black border-b-2 border-black"
                      : "text-gray-700 hover:text-black"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-8">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-80">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent outline-none ml-2 w-full text-sm"
              />
            </div>
            <div className="flex items-center gap-6 ">
              {/* Mobile Search Icon */}
              <button className="md:hidden">
                <Search size={22} />
              </button>

              <Link to="/wishlist">
                <Heart size={22} />
              </Link>

              <Link to="/account">
                <User size={22} />
              </Link>

              <Link to="/cart" className="relative">
                <ShoppingCart size={22} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
              <Link to="/login">
                {/* <User size={22} /> */}
                <h2>Login</h2>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 font-medium ${
                    isActive ? "text-black" : "text-gray-700"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Search */}
            <div className="md:hidden flex items-center bg-gray-100 rounded-full px-4 py-2 mt-4">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-transparent outline-none ml-2 w-full text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
