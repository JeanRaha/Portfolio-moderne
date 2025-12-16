import React, { useState } from "react";
import { FiX, FiMenu } from "react-icons/fi";


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Définir les items avec le lien vers les sections
  const navItems = [
    { label: "Home", href: "#Hero" },
    { label: "About", href: "#Intro" },
    { label: "Works", href: "#Works" },
    { label: "Archive", href: "#Archive" },
    { label: "Contact", href: "#Contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020d1a]/70 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-extrabold tracking-wide text-white">
          Jean<span className="text-blue-400">R.</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-10 text-sm text-gray-300">
          {navItems.map((item) => (
            <li key={item.label} className="relative group">
              <a
                href={item.href}
                className="hover:text-white transition-colors duration-300"
              >
                {item.label}
              </a>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 group-hover:w-full transition-all duration-300"></span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="Mailto:jeanraha27@gmail.com"
          className="hidden md:inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium transition"
        >
          Let’s Talk
        </a>

        {/* Mobile Menu Icon */}
        <div 
          className="md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="h-screen md:hidden bg-[#020d1a]/95 backdrop-blur-lg absolute w-full top-full left-0 shadow-lg ">
          <ul className="flex flex-col items-center gap-6 py-6 text-white text-lg">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="hover:text-blue-400 transition-colors duration-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="Mailto:jeanraha27@gmail.com" 
                className="inline-flex px-6 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition"
              >
                Let’s Talk
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}



