"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);

  // Close menu automatically when window resizes to desktop view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="flex justify-between items-center px-6 py-4 shadow-lg bg-gradient-to-r from-white via-gray-100 to-white sticky top-0 z-50 transition-colors">
      
      {/* Logo with gradient text */}
      <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 select-none">
        MyStore
      </h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a
          href="#"
          className="hover:text-blue-600 transition-colors duration-300"
        >
          Home
        </a>
        <a
          href="#"
          className="hover:text-blue-600 transition-colors duration-300"
        >
          Shop
        </a>
        <a
          href="#"
          className="hover:text-blue-600 transition-colors duration-300"
        >
          Contact
        </a>
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden p-3 rounded-full hover:bg-gray-200 transition duration-300 shadow-sm"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        {open ? <X size={28} className="text-blue-600" /> : <Menu size={28} className="text-blue-600" />}
      </button>

      {/* Mobile Menu */}
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
