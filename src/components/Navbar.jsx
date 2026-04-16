import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Company", href: "#company" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed w-full bg-gray-50 top-0 left-0 right-0 z-50 shadow-sm">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        
        {/* MAIN NAV BAR */}
        <div className="flex items-center justify-between py-3 md:py-4">

          {/* LOGO */}
          <div className="flex items-center text-xl sm:text-2xl font-bold text-gray-900">
            <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border-4 border-pink-600 text-pink-600 mr-2">
              P
            </div>
            <span>
              ro<span className="text-yellow-500">Service</span>
            </span>
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            {navItems.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  className="hover:text-green-500 transition-colors"
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>

          {/* RIGHT BUTTON */}
          <div className="hidden md:block">
            <button className="px-5 py-2 rounded-xl bg-pink-500 text-white font-medium hover:bg-pink-600 transition">
              Get Started
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden">
            <button onClick={toggleMenu}>
              {isMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>

        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-3">
            <div className="space-y-2">
              {navItems.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {name}
                </a>
              ))}

              <div className="px-4 pt-2">
                <button className="w-full py-2 rounded-lg bg-pink-500 text-white font-medium hover:bg-pink-600">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;