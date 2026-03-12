"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, GraduationCap } from "lucide-react";
import BookingCTA from "./BookingCTA";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-[#0f2a5e] rounded-lg p-1.5">
              <GraduationCap size={22} className="text-amber-400" />
            </div>
            <div>
              <p className="font-bold text-[#0f2a5e] text-lg leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
                EduPeak
              </p>
              <p className="text-[10px] text-slate-500 tracking-widest uppercase">
                Coaching Institute
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-[#0f2a5e] border-b-2 border-amber-400 pb-0.5"
                    : "text-slate-600 hover:text-[#0f2a5e]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <BookingCTA />
            </div>
            <button
              className="md:hidden text-slate-700"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 px-4 pb-4"
          >
            <div className="flex flex-col gap-3 pt-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium py-1.5 ${
                    pathname === link.href
                      ? "text-[#0f2a5e] font-semibold"
                      : "text-slate-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <BookingCTA className="w-full text-center mt-2" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}