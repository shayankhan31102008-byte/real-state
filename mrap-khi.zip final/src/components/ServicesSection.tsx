import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { SERVICES } from "../data";
import { Check, ArrowRight } from "lucide-react";

interface TiltCardProps {
  service: typeof SERVICES[number];
  index: number;
}

function TiltCard({ service, index }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Mouse coords relative to card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Constrain rotation to max 8 degrees
    const rX = -(mouseY / (height / 2)) * 8;
    const rY = (mouseX / (width / 2)) * 8;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="h-full cursor-pointer perspective-1000 select-none pb-2"
      id={`services-card-wrap-${service.id}`}
    >
      <div
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.1s ease-out, box-shadow 0.3s ease",
        }}
        className="h-full bg-white border border-neutral-100 shadow-[0_5px_22px_rgba(0,0,0,0.015)] hover:shadow-[0_20px_50px_rgba(201,169,110,0.05)] hover:border-luxury-gold/35 p-8 lg:p-10 flex flex-col justify-between transition-all duration-300 relative group"
      >
        <div>
          {/* Index Counter */}
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-mono text-luxury-gold font-semibold tracking-wider">
              SERVICE {String(index + 1).padStart(2, "0")}
            </span>
            <div className="w-6 h-[1px] bg-neutral-100 group-hover:bg-luxury-gold group-hover:w-12 transition-all duration-500" />
          </div>

          <h3 className="font-serif text-xl md:text-2xl text-neutral-900 font-semibold mb-4 group-hover:text-luxury-gold transition-colors duration-300">
            {service.title}
          </h3>

          <p className="font-sans text-neutral-500 text-xs md:text-sm leading-relaxed mb-6">
            {service.description}
          </p>

          {/* List of custom luxury features */}
          <ul className="space-y-3.5 border-t border-neutral-100 pt-6">
            {service.features.map((feature, i) => (
              <li key={i} className="flex items-start space-x-2.5">
                <div className="mt-1 flex-shrink-0">
                  <Check className="w-3.5 h-3.5 text-luxury-gold" />
                </div>
                <span className="font-sans text-neutral-700 text-xs md:text-[13px] font-medium leading-tight">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center space-x-2 text-xs uppercase tracking-widest font-sans font-bold text-neutral-600 group-hover:text-luxury-gold transition-colors duration-300">
          <span>Inquire Concept</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
        </div>

        <div className="absolute top-0 right-0 w-[2px] h-0 bg-luxury-gold group-hover:h-full transition-all duration-500" />
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[#FCFBFA] border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Upper Title Section */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-semibold mb-3 block">
            Scope of Competencies
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 leading-[1.15]" id="services-heading">
            Turnkey Services & Engineering
          </h2>
          <div className="w-16 h-[1.5px] bg-luxury-gold mt-6 mb-8" />
          <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed">
            By operating as a single, multi-disciplinary practice containing architects, structural calculations consultants, spatial stylists, and heavy civil steel builders, MRAP-KHI achieves absolute coordination efficiency.
          </p>
        </div>

        {/* Dynamic Services Grid carrying 3D Custom Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`${index === 6 ? "md:col-span-2 lg:col-span-3 lg:max-w-2xl lg:mx-auto" : ""}`}
            >
              <TiltCard service={service} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
