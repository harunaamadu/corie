"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroSection from "@/components/layout/HeroSection";
import Brands from "@/components/layout/Brands";

export default function Home() {
  return (
    <main className="h-full w-full flex flex-col justify-center">
      <HeroSection />
      <Brands />
    </main>
  );
}
