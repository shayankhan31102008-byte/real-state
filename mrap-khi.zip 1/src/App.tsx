import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Lenis from "lenis";
import { ArrowDown, CornerRightDown, ShieldCheck, Compass, Briefcase } from "lucide-react";

// Components
import Navbar from "./components/Navbar";
import HeroCanvas from "./components/HeroCanvas";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

// Easily replaceable video background URL for the Hero Section
const HERO_VIDEO_URL = "https://res.cloudinary.com/dprda47jj/video/upload/v1781796809/VID_ybzscg.mp4";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // 1. Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // 2. Setup IntersectionObserver for Section-Tracking in Header
  useEffect(() => {
    const sections = ["home", "about", "services", "projects", "why-us", "testimonials", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-45% 0px -45% 0px", // Trigger when section occupies center window
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  // 3. Navigation Anchor Handler
  const handleNavigation = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#FCFBFA] text-neutral-900 overflow-x-hidden font-sans select-none">
      
      {/* Premium Luxury Navbar */}
      <Navbar onNavClick={handleNavigation} activeSection={activeSection} />

      {/* Hero Section Container (Full Viewport) */}
      <section id="home" className="relative w-full h-screen flex items-center justify-start overflow-hidden pt-20 bg-neutral-950">
        
        {/* Background Video (Autoplay, Loop, Muted, Playsinline, Cover optimized) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none filter brightness-[0.75] contrast-[1.05]"
          style={{ objectPosition: "center center" }}
        >
          <source src={HERO_VIDEO_URL} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dynamic decorative backdrop mask and dark cinematic vignettes for top-tier readability */}
        <div className="absolute inset-0 bg-neutral-950/40 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/85 via-neutral-950/50 to-neutral-500/10 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-transparent to-neutral-950/40 z-10 pointer-events-none" />

        {/* Content Box */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col justify-center items-start">
            
            {/* Top Tagline with slide effect - Styled with premium blur */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/10 text-white px-3.5 py-1.5 mb-6 text-[10px] uppercase font-mono tracking-[0.2em]"
            >
              <Compass className="w-3.5 h-3.5 text-luxury-gold animate-spin-slow" style={{ animationDuration: '8s' }} />
              <span className="text-white/90">Moeez Rahim & Partners · Prime Architecture</span>
            </motion.div>

            {/* Main Luxury Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-medium md:font-semibold leading-[1.12] tracking-wide mb-6 drop-shadow-sm"
              id="hero-main-title"
            >
              Designing Spaces <br />
              That Define <span className="text-luxury-gold italic">Excellence</span>.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-neutral-200 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl mb-10 drop-shadow-sm"
              id="hero-subheading"
            >
              Architecture, Interior Design & Construction Solutions Built For Modern Living. Redefining high-end residential estates, commercial towers and corporate portfolios.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => handleNavigation("projects")}
                className="bg-luxury-gold border border-luxury-gold text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase hover:bg-white hover:text-neutral-950 hover:border-white transition-all duration-500 cursor-pointer text-center focus:outline-none shadow-lg shadow-luxury-gold/10"
                id="hero-view-projects-btn"
              >
                View Projects
              </button>
              <button
                onClick={() => handleNavigation("contact")}
                className="border border-white/20 bg-white/10 backdrop-blur-md text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase hover:bg-neutral-100 hover:text-neutral-955 hover:border-white transition-all duration-500 cursor-pointer text-center focus:outline-none"
                id="hero-book-consult-btn"
              >
                Book Consultation
              </button>
            </motion.div>

          </div>

          {/* Right Column: Decorative metadata side-rail on Desktop */}
          <div className="hidden lg:col-span-4 lg:flex flex-col justify-end items-end h-full py-10 select-none">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.1, delay: 0.4 }}
              className="space-y-6 text-right"
              id="hero-side-rail"
            >
              <div className="border-r-2 border-luxury-gold pr-4">
                <span className="text-[10px] font-mono text-neutral-400 block uppercase">GEOGRAPHIC COORD</span>
                <span className="font-sans text-xs font-bold text-white">24.8607° N, 67.0011° E</span>
                <span className="text-[10px] text-neutral-350 block">Karachi, PK</span>
              </div>
              <div className="border-r-2 border-white/20 pr-4">
                <span className="text-[10px] font-mono text-neutral-400 block uppercase">FIRM IDENTITY</span>
                <span className="font-sans text-xs font-bold text-white">Moeez Rahim & Partners</span>
                <span className="text-[10px] text-neutral-350 block">Tectonic Architects</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Absolute Bottom Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <motion.button
            onClick={() => handleNavigation("about")}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="flex flex-col items-center space-y-2 text-white/80 hover:text-luxury-gold cursor-pointer focus:outline-none"
            id="hero-scroll-indicator"
          >
            <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-bold">Discover</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.button>
        </div>

      </section>

      {/* Sections structure */}
      <AboutSection onLearnMoreClick={() => handleNavigation("projects")} />
      <ProjectsSection />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
      
      {/* Universal Footer */}
      <Footer onNavClick={handleNavigation} />

    </div>
  );
}
