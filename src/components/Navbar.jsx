import React, { useRef, useEffect, useMemo } from "react";
import { gsap } from "gsap";

import {
  FiGithub,
  FiMenu,
  FiInstagram,
  FiArrowUpRight,
} from "react-icons/fi";

export default function Navbar() {
  const navRef = useRef(null);

  // Memoize particle data to avoid different positions/sizes on every render
  const particles = useMemo(() =>
    Array.from({ length: 25 }).map(() => ({
      width: Math.random() * 8 + 2,
      height: Math.random() * 8 + 2,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }))
  , []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        {
          y: -100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    });
  
    return () => ctx.revert();
  }, []);
 

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Particles */}
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none select-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white/10 animate-pulse"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              left: `${p.left}%`,
              top: `${p.top}%`,
            }}
            aria-hidden="true"
          />
        ))}
      </div>

      <nav
        ref={navRef}
        className="fixed top-5 left-1/2 -translate-x-1/2
        w-[95%] max-w-7xl
        backdrop-blur-xl
        bg-white/5
        border border-white/10
        rounded-full
        px-8 py-4
        z-50"
        role="navigation"
        aria-label="main navigation"
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <h1
            className="
            text-2xl font-black
            tracking-widest
            cursor-pointer
            hover:scale-110
            transition-all
            duration-300"
            tabIndex={0}
            aria-label="XFLEX logo"
          >
            ANIME VERSE
          </h1>

          {/* Links */}
          <div className="hidden md:flex gap-10">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="
                relative
                group
                text-sm
                uppercase
                tracking-widest"
              >
                {item.name}
                <span
                  className="
                  absolute
                  left-0
                  -bottom-2
                  h-[2px]
                  w-0
                  bg-white
                  transition-all
                  duration-500
                  group-hover:w-full"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                h-11 w-11
                rounded-full
                bg-white/5
                border border-white/10
                flex items-center justify-center
                hover:rotate-12
                transition-transform
              "
            >
              <FiGithub />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="
                h-11 w-11
                rounded-full
                bg-white/5
                border border-white/10
                flex items-center justify-center
                hover:rotate-12
                transition-transform
              "
            >
              <FiInstagram />
            </a>

            <a
              href="#contact"
              className="
                hidden md:flex
                items-center gap-2
                px-5 py-3
                rounded-full
                bg-white
                text-black
                font-medium
                hover:gap-4
                transition-all
              "
              tabIndex={0}
            >
              {"Let's Talk"}
              <FiArrowUpRight />
            </a>

            <button className="md:hidden text-2xl" aria-label="Open menu" type="button">
              <FiMenu />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}