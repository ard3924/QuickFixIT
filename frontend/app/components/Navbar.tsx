"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-dark/80 to-dark/30 backdrop-blur-xl border-b border-primary/10 shadow-[0_4px_20px_-10px_rgba(59,130,246,0.4)]">

      {/* Bottom glowing separator */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* LOGO */}
        <h1 className="text-xl font-semibold tracking-tight">
          QuickFix<span className="text-primary"> IT</span>
        </h1>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-10 text-sm">
          {["services", "testimonials", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative text-muted hover:text-primary transition group"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* CTA */}
          <a
            href="#contact"
            className="px-4 py-2 bg-primary text-foreground rounded-lg hover:bg-primary/80 transition shadow-[0_0_12px_-3px_rgba(59,130,246,0.6)]"
          >
            Get Started
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-dark/95 backdrop-blur-xl border-t border-primary/10">
          <ul className="flex flex-col gap-6 px-6 py-6 text-sm text-muted">
            {["services", "testimonials", "contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  onClick={() => setOpen(false)}
                  className="block hover:text-primary transition"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-block px-4 py-2 bg-primary text-foreground rounded-lg hover:bg-primary/80 transition shadow-[0_0_12px_-3px_rgba(59,130,246,0.6)]"
            >
              Get Started
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
}