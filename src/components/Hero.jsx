import React, { useRef } from "react";
import { FiArrowUpRight, FiGithub, FiInstagram } from "react-icons/fi";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef();

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(".hero-badge", {
      y: 30,
      opacity: 0,
      duration: 0.8,
    })
      .from(
        ".hero-title",
        {
          y: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
        },
        "-=0.4"
      )
      .from(
        ".hero-desc",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
        },
        "-=0.5"
      )
      .from(
        ".hero-btn",
        {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.2,
        },
        "-=0.4"
      );
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center px-6 md:px-20 overflow-hidden"
    >
      {/* Content */}
      <div className="max-w-7xl mx-auto w-full">
        {/* Badge */}
        <div className="hero-badge mb-8">
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs uppercase tracking-[0.25em]">
            React • GSAP • Three.js Developer
          </span>
        </div>

        {/* Heading */}
        <div className="overflow-hidden">
          <h1 className="hero-title text-6xl md:text-8xl lg:text-[10rem] font-black leading-none">
            Yash
          </h1>
        </div>

        <div className="overflow-hidden">
          <h1 className="hero-title text-6xl md:text-8xl lg:text-[10rem] font-black leading-none text-white/70">
            CREATES
          </h1>
        </div>

        <div className="overflow-hidden">
          <h1 className="hero-title text-6xl md:text-8xl lg:text-[10rem] font-black leading-none bg-gradient-to-r from-white via-white/60 to-white/20 bg-clip-text text-transparent">
            EXPERIENCES
          </h1>
        </div>

        {/* Description */}
        <p className="hero-desc mt-10 max-w-xl text-lg text-zinc-400">
          Building immersive digital experiences using React, GSAP,
          Three.js and modern web technologies with a focus on
          interaction, performance and premium design.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <button className="hero-btn flex items-center gap-2 px-7 py-4 rounded-full bg-white text-black font-semibold hover:gap-4 transition-all duration-300">
            View Projects
            <FiArrowUpRight />
          </button>

          <button className="hero-btn px-7 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all">
            Contact Me
          </button>
        </div>

        {/* Socials */}
        <div className="mt-16 flex gap-4">
          <a
            href="#"
            className="hero-btn h-12 w-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-all"
          >
            <FiGithub size={20} />
          </a>

          <a
            href="#"
            className="hero-btn h-12 w-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-all"
          >
            <FiInstagram size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Scroll Text */}
      <div className="absolute bottom-10 left-6 md:left-20 text-sm uppercase tracking-[0.3em] text-zinc-500">
        Scroll To Explore
      </div>
    </section>
  );
}
