import { motion } from "motion/react";
import { WHY_CHOOSE_US } from "../data";
import { Users, Layers, ShieldCheck, Landmark, Clock, HeartHandshake } from "lucide-react";

export default function WhyChooseUs() {
  const getIcon = (id: string) => {
    switch (id) {
      case "why-1":
        return <Users className="w-5 h-5 text-luxury-gold" />;
      case "why-2":
        return <Layers className="w-5 h-5 text-luxury-gold" />;
      case "why-3":
        return <ShieldCheck className="w-5 h-5 text-luxury-gold" />;
      case "why-4":
        return <Landmark className="w-5 h-5 text-luxury-gold" />;
      case "why-5":
        return <Clock className="w-5 h-5 text-luxury-gold" />;
      case "why-6":
        return <HeartHandshake className="w-5 h-5 text-luxury-gold" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-luxury-gold" />;
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="why-us" className="py-24 md:py-32 bg-[#FCFBFA] border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16 md:mb-24">
          <div className="lg:col-span-6">
            <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-semibold mb-3 block">
              The Firm Advantage
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 leading-[1.15]" id="why-choose-heading">
              Why Discerning Clients Trust MRAP<span className="text-luxury-gold font-sans font-light">-</span>KHI
            </h2>
            <div className="w-16 h-[1.5px] bg-luxury-gold mt-6" />
          </div>
          <div className="lg:col-span-6">
            <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed">
              We operate above standard building codes to form a sanctuary of absolute compliance, premium material inputs, and transparent digital tracing. Moeez Rahim & Partners sets a distinct pinnacle of luxury execution.
            </p>
          </div>
        </div>

        {/* Animated Icon Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          id="why-choose-grid"
        >
          {WHY_CHOOSE_US.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className="bg-white p-8 lg:p-10 border border-neutral-100 hover:border-luxury-gold/30 hover:bg-white hover:shadow-[0_15px_45px_rgba(201,169,110,0.035)] relative overflow-hidden transition-all duration-500 group"
              id={`why-choose-card-${item.id}`}
            >
              {/* Backglow accent decoration */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-luxury-gold/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700" />

              {/* Icon Container */}
              <div className="w-12 h-12 bg-neutral-50 flex items-center justify-center border border-neutral-100 mb-6 shadow-sm group-hover:bg-luxury-gold/5 group-hover:border-luxury-gold/25 transition-all duration-500">
                {getIcon(item.id)}
              </div>

              <h3 className="font-serif text-lg md:text-xl text-neutral-900 font-bold mb-4 group-hover:text-luxury-gold transition-colors duration-300">
                {item.title}
              </h3>

              <p className="font-sans text-neutral-500 text-xs md:text-sm leading-relaxed">
                {item.description}
              </p>

              {/* Elegant Accent Anchor Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-luxury-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
