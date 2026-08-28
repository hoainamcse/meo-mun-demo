import { BriefSection, PaletteSection } from "./case-study/AboutSections";
import {
  CreditsSection,
  RelatedSection,
} from "./case-study/CreditsAndRelated";
import CursorFollower from "./case-study/CursorFollower";
import HeroSection from "./case-study/HeroSection";
import Loader from "./case-study/Loader";
import RevealObserver from "./case-study/RevealObserver";
import SiteFooter from "./case-study/SiteFooter";
import SiteHeader from "./case-study/SiteHeader";
import WorkSection from "./case-study/WorkSection";

export default function CaseStudy() {
  return (
    <>
      <Loader />
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <BriefSection />
        <PaletteSection />
        <WorkSection />
        <CreditsSection />
        <RelatedSection />
      </main>
      <SiteFooter />
      <CursorFollower />
      <RevealObserver />
    </>
  );
}
