import Hero from "@/components/home/Hero";
import HeroIntro from "@/components/home/HeroIntro";
import SiteHeader from "@/components/layout/SiteHeader";

export default function Home() {
  return (
    <>
      <noscript>
        <style>{`[data-hero-veil]{display:none!important}[data-hero-header],[data-hero-eyebrow],[data-hero-line],[data-hero-support],[data-hero-cta],[data-hero-meta],[data-hero-stage],[data-hero-stage-light],[data-hero-ambient]{opacity:1!important}`}</style>
      </noscript>

      <HeroIntro>
        <SiteHeader />
        <Hero />
      </HeroIntro>
    </>
  );
}
