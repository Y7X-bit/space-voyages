import SpaceNavbar from "@/components/SpaceNavbar";
import HeroSection from "@/components/HeroSection";
import PartnersBar from "@/components/PartnersBar";
import VoyagesSection from "@/components/VoyagesSection";
import MissionScienceSlider from "@/components/MissionScienceSlider";
import TechnologySection from "@/components/TechnologySection";
import SafetyRecordSection from "@/components/SafetyRecordSection";
import SmoothScrollController from "@/components/SmoothScrollController";
import Reveal from "@/components/Reveal";

const Divider = () => (
  <div className="relative z-10 px-8 lg:px-16">
    <div className="h-px bg-white/10" />
  </div>
);

const Index = () => {
  return (
    <div className=" relative w-full bg-background">
      <SpaceNavbar />
      <SmoothScrollController />

      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl animate-float-slow" />
        <div className="absolute right-[-5rem] top-1/3 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl animate-float-mid" />
        <div className="absolute bottom-[-7rem] left-1/3 h-96 w-96 rounded-full bg-indigo-300/15 blur-3xl animate-float-reverse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.28)_0,transparent_2px),radial-gradient(circle_at_78%_28%,rgba(255,255,255,0.2)_0,transparent_2px),radial-gradient(circle_at_56%_82%,rgba(255,255,255,0.23)_0,transparent_2px),radial-gradient(circle_at_32%_66%,rgba(255,255,255,0.16)_0,transparent_2px)] bg-[length:340px_340px] opacity-45 animate-twinkle-drift" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px] opacity-20 animate-grid-drift" />
      </div>

      <div className="fixed inset-0 z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover animate-video-breathe"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/images/hero_bg.jpeg"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_115329_5e00c9c5-4d69-49b7-94c3-9c31c60bb644.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <Reveal id="home" className="relative z-10 flex flex-col min-h-screen" delayMs={50}>
        <HeroSection />
        <PartnersBar />
      </Reveal>

      <Divider />
      <section id="science" className="glass-surface relative z-10 mx-3 my-6 overflow-hidden rounded-[32px] animate-fade-in md:mx-6 lg:mx-10">
        <Reveal delayMs={120} className="relative z-10">
          <MissionScienceSlider />
        </Reveal>
      </section>
      <Divider />
      <section id="voyages" className="glass-surface relative z-10 mx-3 my-6 overflow-hidden rounded-[32px] animate-fade-in md:mx-6 lg:mx-10">
        <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
        <Reveal delayMs={80} className="relative z-10">
          <VoyagesSection />
        </Reveal>
      </section>
      <Divider />
      <section id="safety" className="glass-surface relative z-10 mx-3 my-6 overflow-hidden rounded-[32px] animate-fade-in md:mx-6 lg:mx-10">
        <div className="pointer-events-none absolute -left-10 top-10 h-40 w-40 rounded-full bg-indigo-200/15 blur-3xl" />
        <Reveal delayMs={200} className="relative z-10">
          <SafetyRecordSection />
        </Reveal>
      </section>
      <Divider />
      <section id="technology" className="glass-surface relative z-10 mx-3 my-6 overflow-hidden rounded-[32px] animate-fade-in md:mx-6 lg:mx-10">
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-cyan-200/15 blur-3xl" />
        <Reveal delayMs={160} className="relative z-10">
          <TechnologySection />
        </Reveal>
      </section>

      <footer className="glass-surface relative z-10 border-t border-white/15 bg-transparent px-6 py-2 lg:px-16 lg:py-3">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-2 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-1">
            <p className="poppins-thin m-0 inline-block text-[clamp(1.7rem,6.5vw,4rem)] leading-[0.88] tracking-[0.16em] text-white/92">
              Y7XIFIED
            </p>

            <p className="text-[11px] font-body uppercase tracking-[0.22em] text-white/36">
              © 2026 Space Voyages. All rights reserved.
            </p>
          </div>

          <div className="w-full max-w-[300px]">
            <img
              src="/assets/footer.png"
              alt="Pixel-art terminal scene"
              className="block h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;






