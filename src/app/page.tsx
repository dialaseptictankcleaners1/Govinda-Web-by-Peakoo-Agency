import { Preloader } from "@/components/Preloader";
import { HeroAndTicker } from "@/components/home/HeroAndTicker";
import { AboutAndServices } from "@/components/home/AboutAndServices";
import { CarouselsSection } from "@/components/home/CarouselsSection";
import {
  ProcessSection,
  TrustAndTestimonialsSection,
} from "@/components/home/ProcessTrustAndSocial";
import { VideoReelsSection } from "@/components/home/VideoReelsSection";
import { GuidesFaqAndCta } from "@/components/home/GuidesFaqAndCta";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <HeroAndTicker />
      <AboutAndServices />
      <CarouselsSection />
      <ProcessSection />
      <VideoReelsSection />
      <TrustAndTestimonialsSection />
      <GuidesFaqAndCta />
    </>
  );
}
