"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FaBars,
  FaTimes,
  FaUser,
  FaBriefcase,
  FaTools,
  FaGraduationCap,
  FaBlog,
  FaProjectDiagram,
} from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // prevent page scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleClose = () => setIsOpen(false);

  return (
    <>
      {/* Top navbar */}
      <nav className="fixed top-0 left-0 w-full z-[9999] bg-transparent backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          {/* Logo */}
          <Link
            href="/"
            className="text-[#16f2b3] text-2xl md:text-3xl font-bold tracking-wide"
          >
            ARKA GHOSH
          </Link>

          {/* HAMBURGER — always visible */}
          <button
            id="open-menu-btn"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="ml-4 relative z-[10001] text-[#16f2b3] focus:outline-none p-2 rounded hover:bg-white/10"
          >
            <FaBars size={28} />
          </button>
        </div>
      </nav>

      {/* Sidebar overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[10000] flex justify-end">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/60"
            onClick={handleClose}
          />

          {/* sidebar */}
          <aside className="relative w-80 md:w-72 bg-[#0d1224] h-full shadow-lg p-6 overflow-auto">
            <button
              onClick={handleClose}
              aria-label="Close menu"
              className="absolute top-6 right-6 text-[#16f2b3] focus:outline-none"
            >
              <FaTimes size={24} />
            </button>

            <nav className="mt-16 flex flex-col gap-6">
              <Link
                href="/#about"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaUser /> ABOUT
              </Link>
              <Link
                href="/#experience"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaBriefcase /> EXPERIENCE
              </Link>
              <Link
                href="/#skills"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaTools /> SKILLS
              </Link>
              <Link
                href="/#education"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaGraduationCap /> EDUCATION
              </Link>
              <Link
                href="/blog"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaBlog /> BLOGS
              </Link>
              <Link
                href="/#projects"
                onClick={handleClose}
                className="flex items-center gap-3 text-white text-lg hover:text-[#16f2b3]"
              >
                <FaProjectDiagram /> PROJECTS
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
