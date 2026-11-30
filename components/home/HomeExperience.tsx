import HeroSection from "@/components/layout/HeroSection";
import HomeSections from "./HomeSections";

/** Proposed below-fold content is visible only in local development. */
export default function HomeExperience() {
  return <><HeroSection /><HomeSections stage={process.env.NODE_ENV === "development" ? "preview" : "published"} /></>;
}
