"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ✅ Register plugin safely
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Brand {
  label: string;
  lightSrc: string;
  darkSrc: string;
}

const brands: Brand[] = [
  { label: "Brand 1", lightSrc: "/brands/brand1-dark.png", darkSrc: "/brands/brand1-light.png" },
  { label: "Brand 2", lightSrc: "/brands/brand2-dark.png", darkSrc: "/brands/brand2-light.png" },
  { label: "Brand 3", lightSrc: "/brands/brand3-dark.png", darkSrc: "/brands/brand3-light.png" },
  { label: "Brand 4", lightSrc: "/brands/brand4-dark.png", darkSrc: "/brands/brand4-light.png" },
  { label: "Brand 5", lightSrc: "/brands/brand5-dark.png", darkSrc: "/brands/brand5-light.png" },
  { label: "Brand 6", lightSrc: "/brands/brand6-dark.png", darkSrc: "/brands/brand6-light.png" },
];

const Brands = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 30,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
      });

      if (!prefersReducedMotion) {
        const track = trackRef.current!;
        const totalWidth = track.scrollWidth / 2;

        gsap.to(track, {
          x: -totalWidth,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden py-16 mask-[linear-gradient(to_right,transparent_0%,var(--background)_200px,var(--background)_calc(100%-200px),transparent_100%)]">
      <div className="mx-auto max-w-7xl">
        {/* Viewport */}
        <div className="overflow-hidden">
          {/* Track */}
          <div
            ref={trackRef}
            className="flex w-max items-center gap-16 px-6"
          >
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={`${brand.label}-${index}`}
                className="flex h-20 w-40 items-center justify-center"
              >
                {/* Light mode */}
                <img
                  src={brand.lightSrc}
                  alt={brand.label}
                  className="block h-full w-full object-contain opacity-60 transition-opacity duration-300 hover:opacity-100 dark:hidden"
                />

                {/* Dark mode */}
                <img
                  src={brand.darkSrc}
                  alt={brand.label}
                  className="hidden h-full w-full object-contain opacity-60 transition-opacity duration-300 hover:opacity-100 dark:block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;
