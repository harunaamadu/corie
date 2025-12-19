// app/(home)/HeroSection.tsx
import { getHeroSlides } from "@/lib/getHeroSlides";
import HeroSlides from "../ui/heroSlides";

export default async function HeroSection() {
  const slides = await getHeroSlides();

  return <HeroSlides slides={slides} />;
}
