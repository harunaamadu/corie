"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const slides = [
  {
    title: "Redefining Modern Fashion",
    subtitle: "Urban Tailored Jacket",
    image:
      "/images/striped-blouse-fashion.jpg",
  },
  {
    title: "Bold Silhouettes",
    subtitle: "Minimal Street Wear",
    image:
      "/images/young-woman.jpg",
  },
  {
    title: "Timeless Identity",
    subtitle: "Modern Classic Coat",
    image:
      "/images/man-shirt.jpg",
  },
];

export default function LuxuryFashionHero() {
  const textRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  const animateText = () => {
    if (!textRef.current) return;

    gsap.fromTo(
      textRef.current.children,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.18,
        duration: 1.1,
        ease: "power4.out",
      }
    );
  };

  useEffect(() => {
    animateText();
  }, [active]);

  return (
    <section className="relative min-h-full w-full overflow-hidden">
      <div className="layout-container grid min-h-full grid-cols-1 items-center gap-12 py-[4.8svh] md:gap-20 md:grid-cols-2 bg-neutral-950 text-neutral-100">
        {/* Text */}
        <div ref={textRef} className="space-y-8">
          <span className="inline-block border border-neutral-700 px-5 py-1.5 text-xs uppercase tracking-[0.3em] text-neutral-400">
            Atelier Collection
          </span>

          <motion.h1 className="text-4xl font-light leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
            {slides[active].title}
          </motion.h1>

          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            Crafted with restraint and intention. A refined expression of
            contemporary luxury designed to endure beyond trends.
          </p>

          <div className="flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-neutral-100 px-10 py-3 text-xs uppercase tracking-widest text-neutral-950"
            >
              Explore Collection
            </motion.button>

            <span className="text-xs uppercase tracking-widest text-neutral-500">
              {slides[active].subtitle}
            </span>
          </div>

          {/* Fraction Pagination */}
          <div className="flex items-center gap-4 pt-6 text-xs tracking-widest text-neutral-500">
            <span className="text-primary">0{active + 1}</span>
            <span className="h-px w-12 bg-primary/75" />
            <span>0{slides.length}</span>
          </div>
        </div>

        {/* Swiper Image Carousel */}
        <div className="relative mx-auto h-115 w-full max-w-md overflow-hidden rounded-[2rem] md:h-140">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 7000, disableOnInteraction: false }}
            loop
            speed={1200}
            onSlideChange={(swiper) => setActive(swiper.realIndex)}
            className="h-full"
          >
            {slides.map((slide, i) => (
              <SwiperSlide key={i}>
                <div className="relative h-full w-full">
                  <img
                    src={slide.image}
                    alt={slide.subtitle}
                    className="h-full w-full object-cover"
                  />

                  {/* Subtle overlay for luxury depth */}
                  <div className="absolute inset-0 bg-black/10" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Progress bar */}
          <div className="absolute bottom-6 left-1/2 h-px w-40 -translate-x-1/2 bg-neutral-700">
            <div
              className="h-full bg-neutral-100 transition-all duration-700"
              style={{ width: `${((active + 1) / slides.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
