import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS } from "../data";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Optional: Auto slider every 8 seconds
  useEffect(() => {
    const interval = setInterval(handleNext, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#FCFBFA] border-t border-b border-neutral-100 relative overflow-hidden">
      
      {/* Absolute Decorative Watermark quotation background element */}
      <div className="absolute top-10 right-10 md:right-32 opacity-[0.03] select-none pointer-events-none">
        <Quote className="w-96 h-96 text-neutral-400" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title overhead */}
        <div className="text-center mb-16 md:mb-20">
          <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-semibold mb-3 block">
            Client Appraisals
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 leading-tight">
            Patron Testimonials
          </h2>
          <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mt-6" />
        </div>

        {/* Carousel Inner content with AnimatePresence */}
        <div className="relative min-h-[380px] md:min-h-[320px] flex flex-col justify-between" id="testimonials-carousel-box">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-center"
            >
              {/* Luxury Rating Stars */}
              <div className="flex justify-center space-x-1.5 mb-8">
                {[...Array(TESTIMONIALS[activeIdx].rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" />
                ))}
              </div>

              {/* Client Quote */}
              <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-neutral-800 font-light italic leading-relaxed max-w-4xl mx-auto mb-10">
                "{TESTIMONIALS[activeIdx].quote}"
              </blockquote>

              {/* Client Signatures */}
              <div className="flex flex-col items-center">
                <span className="font-serif text-lg text-neutral-900 font-bold tracking-wider">
                  {TESTIMONIALS[activeIdx].name}
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-luxury-gold font-semibold mt-1">
                  {TESTIMONIALS[activeIdx].role}
                </span>
                {TESTIMONIALS[activeIdx].company && (
                  <span className="font-sans text-[11px] text-neutral-500 font-light mt-0.5">
                    {TESTIMONIALS[activeIdx].company}
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Circular Navigation Controls */}
          <div className="flex justify-center items-center space-x-8 mt-12 md:mt-16">
            <button
              onClick={handlePrev}
              className="p-3 border border-neutral-200 text-neutral-700 hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300 cursor-pointer focus:outline-none bg-white rounded-none animate-none"
              id="testimonials-prev-btn"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Pagination Indicators Dots */}
            <div className="flex space-x-2.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className={`w-1.5 h-1.5 transition-all duration-500 cursor-pointer focus:outline-none ${
                    activeIdx === i ? "bg-luxury-gold w-6" : "bg-neutral-200"
                  }`}
                  id={`testimonials-dot-${i}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 border border-neutral-200 text-neutral-700 hover:border-luxury-gold hover:text-luxury-gold transition-all duration-300 cursor-pointer focus:outline-none bg-white rounded-none animate-none"
              id="testimonials-next-btn"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
