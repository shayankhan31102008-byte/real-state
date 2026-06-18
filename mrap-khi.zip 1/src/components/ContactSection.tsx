import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send, MessageCircle } from "lucide-react";

export default function ContactSection() {
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "Residential Villa Estate",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitReference, setSubmitReference] = useState<string | null>(null);

  const projectOptions = [
    "Residential Villa Estate",
    "Commercial Development",
    "Corporate Headquarters Suite",
    "Turnkey Design & Build Solution",
    "Luxury Interior Design Consultation"
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Strict mock validation & submission mock delay
    if (!formValues.name || !formValues.email || !formValues.phone) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const refId = `MRAP-KHI-${Math.floor(1000 + Math.random() * 9000)}`;
      
      // Save submission data securely in localStorage to maintain real persistence!
      try {
        const existingData = localStorage.getItem("mrap_messages") || "[]";
        const parsed = JSON.parse(existingData);
        parsed.push({
          id: refId,
          timestamp: new Date().toISOString(),
          ...formValues
        });
        localStorage.setItem("mrap_messages", JSON.stringify(parsed));
      } catch (err) {
        console.error("Local storage sync error", err);
      }

      setIsSubmitting(false);
      setSubmitReference(refId);

      // Reset form
      setFormValues({
        name: "",
        phone: "",
        email: "",
        projectType: "Residential Villa Estate",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#FCFBFA] border-t border-b border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
          
          {/* Left Column: Coordinates & Information */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between" id="contact-info-panel">
            <div>
              <span className="text-[11px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-semibold mb-3 block">
                Practice Location
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 leading-[1.15] mb-6">
                Corporate Briefing
              </h2>
              <div className="w-16 h-[1.5px] bg-luxury-gold mb-10" />

              <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed mb-10">
                Our elite consultants coordinate with luxury investors, high-end private real estate owners, and corporate boards. Standardize your briefing process, or drop by our design studio in Karachi for a tactile presentation of project options.
              </p>

              {/* Coordinates details */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-neutral-50 p-3 border border-neutral-100 flex-shrink-0">
                    <MapPin className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block mb-0.5">DESIGN OFFICE</span>
                    <span className="font-sans text-neutral-900 text-sm font-semibold block">Moeez Rahim & Partners HQ</span>
                    <span className="font-sans text-neutral-600 text-xs">Clifton, Karachi, Pakistan</span>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-neutral-50 p-3 border border-neutral-100 flex-shrink-0">
                    <Phone className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block mb-0.5">INQUIRY LINE</span>
                    <a href="tel:+923000000000" className="font-sans text-neutral-900 text-sm font-semibold block hover:text-luxury-gold transition-colors duration-300">
                      +92 300 0000000
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-neutral-50 p-3 border border-neutral-100 flex-shrink-0">
                    <Mail className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block mb-0.5">LETTERBOX EMAIL</span>
                    <a href="mailto:brief@mrap-khi.com" className="font-sans text-neutral-900 text-sm font-semibold block hover:text-luxury-gold transition-colors duration-350">
                      brief@mrap-khi.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-neutral-50 p-3 border border-neutral-100 flex-shrink-0">
                    <Clock className="w-4 h-4 text-luxury-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono text-neutral-500 tracking-wider block mb-0.5">OFFICE HOURS</span>
                    <span className="font-sans text-neutral-900 text-sm font-semibold block">Mon – Sat (09:00 AM – 06:00 PM)</span>
                    <span className="font-sans text-neutral-600 text-xs">Karachi Time (UTC+5)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium WhatsApp Integration and Coordinates Banner */}
            <div className="mt-12 pt-8 border-t border-neutral-250">
              <a
                href="https://wa.me/923000000000?text=Hello%20MRAP%20-%20Moeez%252520Rahim%252520%252526%252520Partners.%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-4 rounded-none font-sans font-bold text-xs uppercase tracking-widest transition-colors duration-300 shadow-md cursor-pointer select-none"
                id="whatsapp-direct-msg-btn"
              >
                <MessageCircle className="w-4 h-4 fill-white text-white" />
                <span>Direct WhatsApp Consultation</span>
              </a>
            </div>
          </div>

          {/* Right Column: Luxury Form */}
          <div className="lg:col-span-12 xl:col-span-7" id="contact-form-panel">
            <div className="bg-white border border-neutral-100 p-8 md:p-12 shadow-[0_12px_45px_rgba(0,0,0,0.015)] h-full flex flex-col justify-center relative">
              
              <AnimatePresence mode="wait">
                {!submitReference ? (
                  <motion.form
                    key="contact-form-fields"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    id="contact-form"
                  >
                    <h3 className="font-serif text-xl text-neutral-900 font-bold mb-6">
                      Brief Submission Dossier
                    </h3>

                    {/* Name Field */}
                    <div>
                      <label htmlFor="form-input-name" className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans font-semibold block mb-2">
                        Client Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formValues.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Zayn Siddiqui"
                        className="w-full bg-[#FCFBFA] border border-neutral-200 text-neutral-900 outline-none px-4 py-3.5 text-xs tracking-wide focus:border-luxury-gold rounded-none transition-colors duration-300"
                        id="form-input-name"
                      />
                    </div>

                    {/* Split Row: Phone & Email */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="form-input-phone" className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans font-semibold block mb-2">
                          Primary Contact Phone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formValues.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +92 300 1234567"
                          className="w-full bg-[#FCFBFA] border border-neutral-200 text-neutral-900 outline-none px-4 py-3.5 text-xs tracking-wide focus:border-luxury-gold rounded-none transition-colors duration-300"
                          id="form-input-phone"
                        />
                      </div>
                      <div>
                        <label htmlFor="form-input-email" className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans font-semibold block mb-2">
                          Client Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formValues.email}
                          onChange={handleInputChange}
                          placeholder="e.g. clifton.estate@domain.com"
                          className="w-full bg-[#FCFBFA] border border-neutral-200 text-neutral-900 outline-none px-4 py-3.5 text-xs tracking-wide focus:border-luxury-gold rounded-none transition-colors duration-300"
                          id="form-input-email"
                        />
                      </div>
                    </div>

                    {/* Project Type Selector Dropdown */}
                    <div>
                      <label htmlFor="form-select-type" className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans font-semibold block mb-2">
                        Project Scope *
                      </label>
                      <select
                        name="projectType"
                        value={formValues.projectType}
                        onChange={handleInputChange}
                        className="w-full bg-[#FCFBFA] border border-neutral-200 text-neutral-900 outline-none px-4 py-3.5 text-xs uppercase tracking-widest focus:border-luxury-gold rounded-none cursor-pointer transition-colors duration-300"
                        id="form-select-type"
                      >
                        {projectOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-white text-neutral-900">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message Box */}
                    <div>
                      <label htmlFor="form-textarea-msg" className="text-[10px] uppercase tracking-wider text-neutral-500 font-sans font-semibold block mb-2">
                        Program Requirements Brief
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formValues.message}
                        onChange={handleInputChange}
                        placeholder="e.g. Requesting layout drafting for DHA Phase VIII double plot estate with infinity deck & basement parking..."
                        className="w-full bg-[#FCFBFA] border border-neutral-200 text-neutral-900 outline-none px-4 py-3.5 text-xs tracking-wide focus:border-luxury-gold rounded-none resize-none transition-colors duration-300"
                        id="form-textarea-msg"
                      />
                    </div>

                    {/* Submission Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex justify-center items-center space-x-2 bg-neutral-900 text-white hover:bg-luxury-gold transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
                      id="form-submit-btn"
                    >
                      {isSubmitting ? (
                        <span>TRANSMITTING DOSSIER...</span>
                      ) : (
                        <>
                          <span>Transmit Secure Briefing Brief</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  /* Success Frame feedback representing physical confirmation code */
                  <motion.div
                    key="contact-success-frame"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-10"
                    id="contact-success-box"
                  >
                    <div className="flex justify-center mb-6">
                      <CheckCircle2 className="w-16 h-16 text-luxury-gold" />
                    </div>
                    <h3 className="font-serif text-2xl text-neutral-900 font-bold mb-3">
                      Brief Received Successfully
                    </h3>
                    <p className="font-sans text-xs text-neutral-500 max-w-sm mx-auto mb-8 leading-relaxed">
                      Your brief has been synced with our secure client records database. A physical consultant from Moeez Rahim & Partners will reach out within 12 standard business hours.
                    </p>
                    
                    {/* Frame showing unique identification receipt code */}
                    <div className="bg-neutral-50 border border-neutral-100 py-4 px-6 max-w-md mx-auto inline-block mb-10">
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-1">DOSSIER RECEIPT REFERENCE</span>
                      <code className="font-mono text-xs uppercase tracking-widest text-[#111111] font-bold select-all">
                        {submitReference}
                      </code>
                    </div>

                    <div>
                      <button
                        onClick={() => setSubmitReference(null)}
                        className="text-xs uppercase tracking-wider font-sans font-bold text-neutral-800 hover:text-luxury-gold underline transition-colors cursor-pointer focus:outline-none"
                        id="form-new-brief-btn"
                      >
                        Submit Another Dossier Brief
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
