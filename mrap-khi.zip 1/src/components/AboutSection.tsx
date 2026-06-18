import { motion } from "motion/react";
import { ArrowUpRight, Award, ShieldCheck, Compass, Zap } from "lucide-react";

interface AboutSectionProps {
  onLearnMoreClick: () => void;
}

export default function AboutSection({ onLearnMoreClick }: AboutSectionProps) {
  const stats = [
    { value: "50+", label: "Projects Completed", subtitle: "High-end residential & commercial" },
    { value: "100%", label: "Client Satisfaction", subtitle: "Meticulous quality reviews" },
    { value: "End-to-End", label: "Project Delivery", subtitle: "Architecture through handover" },
    { value: "Karachi", label: "Based Operations", subtitle: "KBCA, CBC & DHA compliant" },
  ];

  const corePillars = [
    {
      icon: <Compass className="w-5 h-5 text-luxury-gold" />,
      title: "Architecture Expertise",
      description: "Generational architecture balancing structural volume, passive solar layouts, and concrete excellence across Karachi's coastal landscape.",
    },
    {
      icon: <Award className="w-5 h-5 text-luxury-gold" />,
      title: "Interior Design Excellence",
      description: "Tactile curations where imported marble, customized brass millwork, and fine lighting design synchronize for dynamic living.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-luxury-gold" />,
      title: "Construction Management",
      description: "High-strength engineering, precise seismic resilience, strict waterproofing logs, and absolute financial auditing.",
    },
    {
      icon: <Zap className="w-5 h-5 text-luxury-gold" />,
      title: "Turnkey Execution",
      description: "A comprehensive solution incorporating architectural drafting, town licensing, execution, fit-out curating, and ready-to-move-in handovers.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-[#FCFBFA] border-t border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Split Layout: Title and Descriptive Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-5">
            <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-semibold mb-3 block">
              About the Practice
            </span>
            <h2 className="font-serif text-3xl md:text-5xl lg:text-5xl text-neutral-900 leading-[1.15]" id="about-heading">
              Moeez Rahim & Partners
            </h2>
            <div className="w-16 h-[1.5px] bg-luxury-gold mt-6" />
          </div>

          <div className="lg:col-span-12 xl:col-span-7">
            <p className="font-serif text-xl md:text-2xl text-neutral-800 leading-relaxed font-light italic mb-6">
              "We design and build enduring structures that define excellence, merging architectural aesthetics with rigorous engineering precision."
            </p>
            <p className="font-sans text-neutral-600 text-sm md:text-base leading-relaxed mb-8">
              Based in Karachi, **MRAP-KHI** is a premier multi-disciplinary practice executing architecture, interior styling, and structural engineering. We deliver tectonic authenticity and structural longevity through an uncompromising commitment to craft. Our single-contract turnkey framework seamlessly eliminates design-to-build bottlenecks for distinguished residential and corporate projects.
            </p>
            <button
              onClick={onLearnMoreClick}
              className="group inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-sans font-bold text-neutral-900 hover:text-luxury-gold transition-colors duration-300 cursor-pointer focus:outline-none"
              id="about-learn-more-btn"
            >
              <span>Explore Our Methodology</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Premium Animated Grid of Pillars */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
        >
          {corePillars.map((pillar, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white p-8 border border-neutral-100/80 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_40px_rgba(201,169,110,0.04)] hover:border-luxury-gold/20 transition-all duration-500 rounded-none relative group"
              id={`about-pillar-${i}`}
            >
              <div className="w-10 h-10 bg-neutral-50 flex items-center justify-center mb-6 group-hover:bg-luxury-gold/5 transition-colors duration-500">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-lg text-neutral-900 font-medium mb-3 group-hover:text-luxury-gold transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="font-sans text-neutral-500 text-xs md:text-sm leading-relaxed">
                {pillar.description}
              </p>
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Animated Statistics Banner */}
        <div className="border-t border-b border-neutral-200/60 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center" id={`about-stat-${i}`}>
                <span className="font-serif text-4xl md:text-5xl lg:text-6xl text-neutral-900 font-semibold tracking-tight text-shadow-sm mb-2">
                  <span className="text-luxury-gold">{stat.value.replace(/[0-9%+]+/g, "")}</span>
                  {stat.value.match(/[0-9%+]+/g)?.[0]}
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-neutral-800 font-semibold mb-1">
                  {stat.label}
                </span>
                <span className="font-sans text-[11px] text-neutral-400 font-light">
                  {stat.subtitle}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
