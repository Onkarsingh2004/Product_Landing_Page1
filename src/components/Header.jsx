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
    <header className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-gray-800 select-none">MyStore</h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
        <a href="#" className="hover:text-black transition-colors">
          Home
        </a>
        <a href="#" className="hover:text-black transition-colors">
          Shop
        </a>
        <a href="#" className="hover:text-black transition-colors">
          Contact
        </a>
      </nav>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden p-2 rounded hover:bg-gray-100 transition"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Menu */}
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}
