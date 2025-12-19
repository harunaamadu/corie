import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import { HeroSlide } from "@/types";

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const ref = doc(db, "hero", "home");
  const snap = await getDoc(ref);

  if (!snap.exists()) return [];

  return snap.data().slides as HeroSlide[];
}
