"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-transparent">
      <nav
        className="mx-auto flex w-full max-w-6xl items-center justify-between py-6 px-6 md:px-10 text-white"
        aria-label="Primary"
      >
        <div className="text-xl font-bold tracking-wide">
          <Link href="/">Michael Johnson</Link>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-light tracking-wider">
          <a href="#about" className="hover:underline underline-offset-4">
            About
          </a>
          <a href="#work" className="hover:underline underline-offset-4">
            Work
          </a>
          <a href="#contact" className="hover:underline underline-offset-4">
            Contact
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-black text-white border-t border-white/10">
          <div className="px-6 py-4 space-y-4">
            <a
              href="#about"
              className="block hover:underline underline-offset-4"
              onClick={() => setOpen(false)}
            >
              About
            </a>
            <a
              href="#work"
              className="block hover:underline underline-offset-4"
              onClick={() => setOpen(false)}
            >
              Work
            </a>
            <a
              href="#contact"
              className="block hover:underline underline-offset-4"
              onClick={() => setOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
