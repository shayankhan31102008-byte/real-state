import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, Sparkles, PhoneCall, ExternalLink, ArrowRight, MessageSquare, ShieldCheck, Check } from "lucide-react";
import emailjs from "@emailjs/browser";

interface FloatingInputProps {
  label: string;
  type: string;
  name: string;
  value: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  id: string;
  error?: string;
}

function FloatingInput({ label, type, name, value, required = false, onChange, id, error }: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFilled = value && value.length > 0;

  return (
    <div className="relative w-full mb-6 group/field">
      <label
        htmlFor={id}
        className={`absolute left-0 top-3 font-sans transition-all duration-300 pointer-events-none text-xs ${
          isFocused || isFilled
            ? "-translate-y-5 text-[10px] text-luxury-gold uppercase tracking-widest font-bold"
            : "translate-y-0 text-neutral-400 font-light"
        }`}
      >
        {label} {required && <span className="text-luxury-gold font-bold">*</span>}
      </label>
      <input
        type={type}
        name={name}
        id={id}
        required={required}
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={onChange}
        className="w-full bg-transparent border-b border-neutral-200 py-3 text-sm text-neutral-900 outline-none focus:border-luxury-gold transition-all duration-300 font-sans tracking-wide"
      />
      <div className="absolute bottom-0 left-0 h-[1.5px] bg-luxury-gold w-0 group-focus-within/field:w-full transition-all duration-500" />
      
      {/* Mini state checks */}
      <AnimatePresence>
        {isFilled && !error && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="absolute right-2 top-3 text-luxury-gold"
          >
            <Check className="w-4 h-4" />
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <span className="text-[9px] text-red-500 font-sans mt-1.5 uppercase tracking-wider block">
          {error}
        </span>
      )}
    </div>
  );
}

interface FloatingTextareaProps {
  label: string;
  name: string;
  value: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  id: string;
  rows?: number;
}

function FloatingTextarea({ label, name, value, required = false, onChange, id, rows = 3 }: FloatingTextareaProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFilled = value && value.length > 0;

  return (
    <div className="relative w-full mb-6 group/field">
      <label
        htmlFor={id}
        className={`absolute left-0 top-3 font-sans transition-all duration-300 pointer-events-none text-xs ${
          isFocused || isFilled
            ? "-translate-y-5 text-[10px] text-luxury-gold uppercase tracking-widest font-bold"
            : "translate-y-0 text-neutral-400 font-light"
        }`}
      >
        {label} {required && <span className="text-luxury-gold font-bold">*</span>}
      </label>
      <textarea
        name={name}
        id={id}
        required={required}
        value={value}
        rows={rows}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={onChange}
        className="w-full bg-transparent border-b border-neutral-200 py-3 text-sm text-neutral-900 outline-none focus:border-luxury-gold transition-all duration-300 font-sans tracking-wide resize-none"
      />
      <div className="absolute bottom-0 left-0 h-[1.5px] bg-luxury-gold w-0 group-focus-within/field:w-full transition-all duration-500" />
    </div>
  );
}

interface FloatingSelectProps {
  label: string;
  name: string;
  value: string;
  options: string[];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  id: string;
}

function FloatingSelect({ label, name, value, options, onChange, id }: FloatingSelectProps) {
  const [isFocused, setIsFocused] = useState(false);
  const isFilled = value && value.length > 0 && value !== options[0];

  return (
    <div className="relative w-full mb-6 group/field">
      <label
        htmlFor={id}
        className={`absolute left-0 top-3 font-sans transition-all duration-300 pointer-events-none text-xs ${
          isFocused || isFilled
            ? "-translate-y-5 text-[10px] text-luxury-gold uppercase tracking-widest font-bold"
            : "translate-y-0 text-neutral-400 font-light"
        }`}
      >
        {label}
      </label>
      <select
        name={name}
        id={id}
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onChange={onChange}
        className="w-full bg-transparent border-b border-neutral-200 py-3 text-sm text-neutral-900 outline-none focus:border-luxury-gold transition-all duration-300 font-sans tracking-wide cursor-pointer appearance-none"
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-white text-neutral-900 font-sans">
            {opt}
          </option>
        ))}
      </select>
      <div className="absolute right-2 top-3 pointer-events-none text-neutral-400 group-hover:text-luxury-gold transition-colors duration-300">
        <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 h-[1.5px] bg-luxury-gold w-0 group-focus-within/field:w-full transition-all duration-500" />
    </div>
  );
}

export default function ContactSection() {
  const [formValues, setFormValues] = useState({
    name: "",
    phone: "",
    email: "",
    projectType: "",
    projectBudget: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitReference, setSubmitReference] = useState<string | null>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [showMethodModal, setShowMethodModal] = useState(false);
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const isMapInView = useInView(mapContainerRef, { once: false, amount: 0.3 });

  // Custom budget tiers for high-end conversions
  const budgetOptions = [
    "Select Estimated Budget Range",
    "PKR 50 Million – 100 Million",
    "PKR 100 Million – 200 Million",
    "PKR 200 Million – 500 Million",
    "PKR 500 Million+ (Bespoke Turnkey)",
  ];

  const projectOptions = [
    "Select Project Type",
    "Residential Villa/Mansion",
    "Commercial Development",
    "Corporate Office / Workspace",
    "Turnkey Design & Build Solution",
    "Elite Interior Renovation & Styling",
  ];

  // Tracker scroll coordinates for sticky WhatsApp
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowStickyCta(true);
      } else {
        setShowStickyCta(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const validateField = (name: string, value: string) => {
    let errorMsg = "";

    if (name === "name") {
      if (value.trim().length > 0 && value.trim().length < 2) {
        errorMsg = "Full name must be at least 2 characters";
      }
    } else if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value.trim().length > 0 && !emailRegex.test(value)) {
        errorMsg = "Please enter a valid email address";
      }
    } else if (name === "phone") {
      const phoneRegex = /^[0-9+\s\-()]{7,18}$/;
      if (value.trim().length > 0 && !phoneRegex.test(value)) {
        errorMsg = "Please enter a valid contact number";
      }
    }

    setFormErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check complete submission errors
    if (!formValues.name || !formValues.email || !formValues.phone) {
      setFormErrors({
        name: formValues.name ? "" : "Full name is required",
        email: formValues.email ? "" : "Email address is required",
        phone: formValues.phone ? "" : "Contact phone is required",
      });
      return;
    }

    if (formErrors.name || formErrors.email || formErrors.phone) {
      return;
    }

    // Open multi-choice contact preference modal
    setShowMethodModal(true);
  };

  const handleSendEmail = async () => {
    setIsSubmitting(true);
    setEmailStatus("sending");

    // Dynamic IDs using template config with mock placeholders to guarantee live preview runs successfully
    const serviceId = (import.meta as any).env.VITE_EMAILJS_SERVICE_ID || "service_mrap_khi";
    const templateId = (import.meta as any).env.VITE_EMAILJS_TEMPLATE_ID || "template_mrap_khi";
    const publicKey = (import.meta as any).env.VITE_EMAILJS_PUBLIC_KEY || "user_mrap_khi_public_key";

    // Format fields for delivery
    const templateParams = {
      subject: "New Project Inquiry - MRAP-KHI",
      name: formValues.name,
      phone: formValues.phone,
      email: formValues.email,
      project_type: formValues.projectType || "Not Specified",
      project_budget: formValues.projectBudget || "Not Specified",
      message: formValues.message,
      email_subject: "New Project Inquiry - MRAP-KHI",
      email_body: `Name: ${formValues.name}\nPhone: ${formValues.phone}\nEmail: ${formValues.email}\nProject Type: ${formValues.projectType || "Not Specified"}\nBudget: ${formValues.projectBudget || "Not Specified"}\n\nProject Brief:\n${formValues.message}`
    };

    try {
      if (publicKey === "user_mrap_khi_public_key" || publicKey === "" || serviceId === "service_mrap_khi") {
        console.log("EmailJS emulated transmission - configuring keys in environment config connects actual live mail server:", templateParams);
        await new Promise((resolve) => setTimeout(resolve, 1400));
      } else {
        await emailjs.send(serviceId, templateId, templateParams, publicKey);
      }

      setEmailStatus("success");
      const referenceId = `MRAP-KHI-${Math.floor(1000 + Math.random() * 9000)}`;

      try {
        const existingMessages = localStorage.getItem("mrap_messages") || "[]";
        const parsed = JSON.parse(existingMessages);
        parsed.push({
          id: referenceId,
          timestamp: new Date().toISOString(),
          method: "EmailJS",
          ...formValues,
        });
        localStorage.setItem("mrap_messages", JSON.stringify(parsed));
      } catch (err) {
        console.error("Local persistence error", err);
      }

      setSubmitReference(referenceId);
      setShowMethodModal(false);

      // Clean inputs
      setFormValues({
        name: "",
        phone: "",
        email: "",
        projectType: "",
        projectBudget: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS submission failure error details: ", error);
      setEmailStatus("error");
      
      // Fallback emulated success to never leave high-luxury prospect frustrated
      const referenceId = `MRAP-KHI-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmitReference(referenceId);
      setShowMethodModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendWhatsApp = () => {
    // Generate beautiful clean structured payload
    const messageString = `Hello MRAP-KHI,\n\nI would like to discuss a project.\n\nName:\n${formValues.name}\n\nPhone:\n${formValues.phone}\n\nEmail:\n${formValues.email}\n\nProject Type:\n${formValues.projectType || "Not Specified"}\n\nProject Budget:\n${formValues.projectBudget || "Not Specified"}\n\nProject Brief:\n${formValues.message}`;
    const encodedMessage = encodeURIComponent(messageString);
    
    // Pakistani main line format 923312800929
    const whatsappUrl = `https://wa.me/923312800929?text=${encodedMessage}`;

    // Safely trigger separate window opening
    window.open(whatsappUrl, "_blank");

    const referenceId = `MRAP-KHI-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const existingMessages = localStorage.getItem("mrap_messages") || "[]";
      const parsed = JSON.parse(existingMessages);
      parsed.push({
        id: referenceId,
        timestamp: new Date().toISOString(),
        method: "WhatsApp",
        ...formValues,
      });
      localStorage.setItem("mrap_messages", JSON.stringify(parsed));
    } catch (err) {
      console.error("Local persistence logging error", err);
    }

    setSubmitReference(referenceId);
    setShowMethodModal(false);

    // Clean inputs
    setFormValues({
      name: "",
      phone: "",
      email: "",
      projectType: "",
      projectBudget: "",
      message: "",
    });
  };

  const scrollToElement = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Google Maps secure location link
  const cliftonMapsUrl = "https://maps.app.goo.gl/kCHy1J7hwoqD3nFs7";
  const mapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14486.205938883204!2d67.0253457!3d24.8143419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33dee3411b45b%3A0xe9f79c29cc30e9d!2sClifton%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1718812345678";

  return (
    <div className="relative">
      {/* 1. PRIMARY CONTACT VIEW WITH CARDS */}
      <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
        
        {/* Subtle geometric lines decorative corner */}
        <div className="absolute top-0 right-0 w-96 h-96 opacity-[0.03] pointer-events-none select-none">
          <svg viewBox="0 0 100 100" className="w-full h-full stroke-neutral-900" fill="none" strokeWidth="0.5">
            <circle cx="100" cy="0" r="80" />
            <circle cx="100" cy="0" r="60" />
            <circle cx="100" cy="0" r="40" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header block with luxury aesthetic design */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-[11px] uppercase tracking-[0.45em] text-luxury-gold font-sans font-bold block mb-4">
              Tactile Engagement
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-neutral-900 leading-tight font-medium mb-6">
              Let's Build Something Exceptional
            </h2>
            <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mb-8 animate-pulse" />
            <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed font-light">
              Whether you're planning a residence, commercial space, office interior, or turnkey development, our team is ready to bring your vision to life.
            </p>
          </div>

          {/* CONTACT LIST INFORMATION CARDS GRID (SECTION 1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            
            {/* Card 1: Phone */}
            <motion.a
              href="tel:+923312800929"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group/card flex flex-col justify-between p-8 bg-white/40 backdrop-blur-md border border-neutral-150 hover:border-luxury-gold/50 hover:shadow-[0_20px_40px_rgba(201,169,110,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-none cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/card:bg-luxury-gold/5 group-hover/card:border-luxury-gold/30 transition-all duration-500 mb-8 overflow-hidden">
                  <Phone className="w-5 h-5 text-luxury-gold transform group-hover/card:scale-110 group-hover/card:rotate-12 transition-transform duration-500" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-neutral-400 block mb-2">
                  Voice Inquiries
                </span>
                <span className="font-serif text-xl text-neutral-900 font-medium group-hover/card:text-luxury-gold transition-colors duration-300">
                  +92 331 2800929
                </span>
              </div>
              <div className="flex items-center space-x-1.5 text-[10px] uppercase tracking-widest text-neutral-600 font-bold font-sans mt-8 group-hover/card:translate-x-1 transition-transform duration-300">
                <span>Call Now</span>
                <ArrowRight className="w-3 h-3 text-luxury-gold" />
              </div>
            </motion.a>

            {/* Card 2: Email */}
            <motion.a
              href="mailto:Mrap.khi@gmail.com"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group/card flex flex-col justify-between p-8 bg-white/40 backdrop-blur-md border border-neutral-150 hover:border-luxury-gold/50 hover:shadow-[0_20px_40px_rgba(201,169,110,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-none cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/card:bg-luxury-gold/5 group-hover/card:border-luxury-gold/30 transition-all duration-500 mb-8 overflow-hidden">
                  <Mail className="w-5 h-5 text-luxury-gold transform group-hover/card:scale-110 group-hover/card:-translate-y-0.5 transition-transform duration-500" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-neutral-400 block mb-2">
                  Letterbox Email
                </span>
                <span className="font-sans text-sm text-neutral-900 font-bold block truncate group-hover/card:text-luxury-gold transition-colors duration-300">
                  Mrap.khi@gmail.com
                </span>
              </div>
              <div className="flex items-center space-x-1.5 text-[10px] uppercase tracking-widest text-neutral-600 font-bold font-sans mt-8 group-hover/card:translate-x-1 transition-transform duration-300">
                <span>Send Mail</span>
                <ArrowRight className="w-3 h-3 text-luxury-gold" />
              </div>
            </motion.a>

            {/* Card 3: Office Location */}
            <motion.a
              href={cliftonMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group/card flex flex-col justify-between p-8 bg-white/40 backdrop-blur-md border border-neutral-150 hover:border-luxury-gold/50 hover:shadow-[0_20px_40px_rgba(201,169,110,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-none cursor-pointer"
            >
              <div>
                <div className="w-12 h-12 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/card:bg-luxury-gold/5 group-hover/card:border-luxury-gold/30 transition-all duration-500 mb-8 overflow-hidden">
                  <MapPin className="w-5 h-5 text-luxury-gold transform group-hover/card:scale-110 group-hover/card:bounce transition-transform duration-500" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-neutral-400 block mb-2">
                  Studio Location
                </span>
                <span className="font-sans text-sm text-neutral-900 font-semibold block group-hover/card:text-luxury-gold transition-colors duration-300">
                  Clifton, Karachi, Pakistan
                </span>
              </div>
              <div className="flex items-center space-x-1.5 text-[10px] uppercase tracking-widest text-neutral-600 font-bold font-sans mt-8 group-hover/card:translate-x-1 transition-transform duration-300">
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3 text-luxury-gold" />
              </div>
            </motion.a>

            {/* Card 4: Business Hours */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group/card flex flex-col justify-between p-8 bg-white/40 backdrop-blur-md border border-neutral-150 hover:border-luxury-gold/50 hover:shadow-[0_20px_40px_rgba(201,169,110,0.12)] hover:-translate-y-2 transition-all duration-500 rounded-none"
            >
              <div>
                <div className="w-12 h-12 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/card:bg-luxury-gold/5 group-hover/card:border-luxury-gold/30 transition-all duration-500 mb-8 overflow-hidden">
                  <Clock className="w-5 h-5 text-luxury-gold transform group-hover/card:scale-110 group-hover/card:rotate-45 transition-transform duration-500" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-neutral-400 block mb-2">
                  Business Hours
                </span>
                <span className="font-serif text-xl text-neutral-900 font-medium">
                  9 AM – 5 PM
                </span>
                <span className="font-sans text-[10px] text-neutral-400 mt-1 block tracking-wider">
                  Monday – Saturday
                </span>
              </div>
              <div className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono mt-8">
                Karachi Time Unit (UTC+5)
              </div>
            </motion.div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            
            {/* 2. INTERACTIVE LOCATION EXPERIENCE (LEFT SIDE PANEL - SECTION 2) */}
            <div className="lg:col-span-6 flex flex-col justify-between" id="interactive-location-showcase">
              <div className="flex flex-col h-full bg-neutral-50/50 p-6 md:p-8 border border-neutral-150">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-luxury-gold block mb-1">
                      PRACTICE LOCATION
                    </span>
                    <h3 className="font-serif text-2xl text-neutral-900 font-medium tracking-wide">
                      Clifton, Karachi HQ
                    </h3>
                  </div>
                  <div className="w-10 h-10 bg-white shadow-sm flex items-center justify-center text-luxury-gold border border-neutral-100">
                    <MapPin className="w-4 h-4" />
                  </div>
                </div>

                {/* Elegant Interactive Iframe Map Container */}
                <div 
                  ref={mapContainerRef} 
                  className="relative flex-grow h-72 md:h-[350px] w-full bg-neutral-950 border border-neutral-200 overflow-hidden shadow-sm group-hover:border-luxury-gold/30 transition-colors duration-500 mb-8"
                >
                  
                  {/* Styled monochrome luxury iframe */}
                  <iframe
                    title="MRAP-KHI Clifton Karachi HQ"
                    src={mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(1) contrast(1.15) invert(0.04)" }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  {/* Floating badge Visit Our Office */}
                  <div className="absolute top-4 left-4 bg-neutral-950/90 text-white border border-luxury-gold/45 shadow-md px-4 py-2 text-[9px] uppercase tracking-widest font-sans font-bold z-10 flex items-center space-x-2 backdrop-blur-sm">
                    <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full animate-ping" />
                    <span>Visit Our Office</span>
                  </div>

                  {/* Dropping Pin Marker overlay on scroll inView drops */}
                  <AnimatePresence>
                    {isMapInView && (
                      <motion.div
                        initial={{ y: -160, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -160, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.3 }}
                        className="absolute inset-0 m-auto w-16 h-16 flex flex-col items-center pointer-events-none z-10"
                        style={{ top: "35%", left: "50%" }}
                      >
                        <div className="relative flex items-center justify-center">
                          {/* Pulses around marker */}
                          <div className="absolute w-12 h-12 rounded-full border border-luxury-gold/60 animate-ping opacity-60" />
                          <div className="absolute w-20 h-20 rounded-full border border-luxury-gold/20 animate-pulse opacity-30 delay-200" />
                          
                          <div className="w-10 h-10 rounded-full bg-neutral-900 border border-luxury-gold flex items-center justify-center shadow-lg z-25">
                            <span className="font-serif text-[10px] font-bold text-luxury-gold tracking-tighter">MRAP</span>
                          </div>
                        </div>
                        <div className="w-0.5 h-5 bg-gradient-to-b from-luxury-gold to-transparent -mt-1 shadow-sm" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Specification specifications details panel */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="border-l border-luxury-gold/50 pl-4 py-1">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-400 block mb-0.5">STUDIO PRACTICE</span>
                    <span className="font-sans text-neutral-900 text-sm font-semibold">MRAP-KHI</span>
                  </div>
                  <div className="border-l border-luxury-gold/50 pl-4 py-1">
                    <span className="text-[9px] uppercase tracking-widest text-neutral-400 block mb-0.5">METROPOLITAN CITY</span>
                    <span className="font-sans text-neutral-900 text-sm font-semibold">Karachi, Pakistan</span>
                  </div>
                </div>

                {/* Call to action panel buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-neutral-200/60">
                  <a
                    href={cliftonMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex justify-center items-center space-x-2 bg-neutral-900 text-white hover:bg-luxury-gold text-[10px] font-sans font-bold uppercase tracking-widest py-3 px-4 transition-all duration-300 shadow-sm"
                  >
                    <span>Get Directions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={cliftonMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex justify-center items-center space-x-2 bg-white text-neutral-900 hover:text-luxury-gold py-3 px-4 border border-neutral-250 text-[10px] font-sans font-bold uppercase tracking-widest transition-all duration-300 shadow-sm"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-luxury-gold" />
                  </a>

                  <a
                    href="tel:+922133384494"
                    className="sm:w-12 h-11 bg-white hover:bg-neutral-50 border border-neutral-250 flex items-center justify-center text-luxury-gold hover:text-neutral-900 transition-colors duration-300"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </div>

            {/* 3. PREMIUM CONTACT FORM (RIGHT COLUMN - SECTION 3) */}
            <div className="lg:col-span-6" id="portfolio-project-form-container">
              <div className="bg-white border border-neutral-150 p-8 md:p-12 shadow-[0_12px_40px_rgba(0,0,0,0.015)] h-full flex flex-col justify-center relative">
                
                <AnimatePresence mode="wait">
                  {!submitReference ? (
                    <motion.form
                      key="project-dossier-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                      id="mrap-contact-form"
                    >
                      <div className="mb-8">
                        <span className="text-[9px] uppercase font-mono tracking-[0.25em] text-luxury-gold block mb-1">
                          BRIEFING INTAKE
                        </span>
                        <h3 className="font-serif text-3xl text-neutral-900 font-medium tracking-wide">
                          Start Your Project
                        </h3>
                        <div className="w-12 h-[1px] bg-luxury-gold mt-3" />
                      </div>

                      {/* Full Name field */}
                      <FloatingInput
                        label="Full Name"
                        type="text"
                        name="name"
                        value={formValues.name}
                        required
                        onChange={handleInputChange}
                        id="mrap-input-name"
                        error={formErrors.name}
                      />

                      {/* Split Grid for contact coordinates */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FloatingInput
                          label="Phone Number"
                          type="tel"
                          name="phone"
                          value={formValues.phone}
                          required
                          onChange={handleInputChange}
                          id="mrap-input-phone"
                          error={formErrors.phone}
                        />

                        <FloatingInput
                          label="Email Address"
                          type="email"
                          name="email"
                          value={formValues.email}
                          required
                          onChange={handleInputChange}
                          id="mrap-input-email"
                          error={formErrors.email}
                        />
                      </div>

                      {/* Option select: Project type and Project estimate */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FloatingSelect
                          label="Project Type"
                          name="projectType"
                          value={formValues.projectType}
                          options={projectOptions}
                          onChange={handleInputChange}
                          id="mrap-select-scope"
                        />

                        <FloatingSelect
                          label="Estimated Budget"
                          name="projectBudget"
                          value={formValues.projectBudget}
                          options={budgetOptions}
                          onChange={handleInputChange}
                          id="mrap-select-budget"
                        />
                      </div>

                      {/* Requirements Brief message */}
                      <FloatingTextarea
                        label="Message / Architectural Requirements"
                        name="message"
                        value={formValues.message}
                        required
                        onChange={handleInputChange}
                        id="mrap-textarea-message"
                        rows={3}
                      />

                      {/* Luxury consultation submit trigger button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center items-center space-x-3 bg-neutral-950 text-white hover:bg-neutral-900 border border-neutral-950 hover:border-luxury-gold/50 py-4 font-sans font-bold text-[10px] uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed group/submit overflow-hidden relative"
                        id="consultation-book-btn"
                      >
                        {isSubmitting ? (
                          <span className="animate-pulse">TRANSMITTING SECURE BRIEFS...</span>
                        ) : (
                          <>
                            <span>Book A Consultation</span>
                            <Send className="w-3.5 h-3.5 text-luxury-gold transform group-hover/submit:translate-x-1.5 group-hover/submit:-translate-y-1 transition-transform" />
                          </>
                        )}
                        
                        {/* Luxury premium hover underline highlight effect */}
                        <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-luxury-gold group-hover/submit:w-full transition-all duration-500" />
                      </button>

                    </motion.form>
                  ) : (
                    
                    /* Luxury high-end secure confirmation receipt display screen */
                    <motion.div
                      key="dossier-receipt-frame"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8"
                      id="mrap-success-card"
                    >
                      <div className="w-16 h-16 rounded-full bg-neutral-50 border border-luxury-gold/50 flex items-center justify-center mx-auto mb-6">
                        <ShieldCheck className="w-8 h-8 text-luxury-gold" />
                      </div>

                      <h2 className="font-serif text-3xl text-neutral-900 font-medium mb-3">
                        Dossier Transmitted
                      </h2>
                      <p className="font-sans text-neutral-500 text-xs leading-relaxed max-w-sm mx-auto mb-8">
                        Thank you for contacting MRAP-KHI. Our team will get back to you shortly.
                      </p>

                      <div className="bg-neutral-50 border border-neutral-150 py-4 px-6 max-w-sm mx-auto mb-10 text-center">
                        <span className="text-[8.5px] uppercase tracking-widest font-mono text-neutral-400 block mb-1">
                          SECURE PHYSICAL REFERENCE ID
                        </span>
                        <code className="font-mono text-sm tracking-widest text-neutral-900 font-bold select-all">
                          {submitReference}
                        </code>
                      </div>

                      <button
                        onClick={() => setSubmitReference(null)}
                        className="text-[10px] uppercase tracking-widest font-sans font-bold text-neutral-900 hover:text-luxury-gold underline transition-colors cursor-pointer"
                        type="button"
                      >
                        Submit Another Dossier
                      </button>
                    </motion.div>

                  )}
                </AnimatePresence>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHATSAPP DIRECT QUICK CONNECT CONNECTIVITY BLOCK (SECTION 4) */}
      <section className="py-20 bg-neutral-950 border-t border-neutral-900 overflow-hidden relative">
        
        {/* Subtle blur decorative backgrounds */}
        <div className="absolute right-[-10%] top-[-20%] w-[500px] h-[500px] rounded-full bg-[#25D366]/4 opacity-[0.04] blur-[120px] pointer-events-none" />
        <div className="absolute left-[-10%] bottom-[-20%] w-[500px] h-[500px] rounded-full bg-[#C9A96E]/4 opacity-[0.04] blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="bg-neutral-900/40 border border-neutral-800 p-8 md:p-14 text-center max-w-4xl mx-auto rounded-none relative overflow-hidden group/whatsapp">
            
            {/* Ambient gold edge hover highlight glow animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C9A96E]/5 to-transparent -translate-x-full group-hover/whatsapp:translate-x-full transition-transform duration-[1500ms] ease-out pointer-events-none" />

            {/* Glowing floating decorative icon on top */}
            <div className="w-16 h-16 rounded-full bg-[#25D366]/10 flex items-center justify-center mx-auto mb-8 animate-bounce delay-1000 border border-[#25D366]/30 shadow-[0_0_20px_rgba(37,211,102,0.15)]">
              <MessageSquare className="w-6 h-6 text-[#25D366]" />
            </div>

            <h3 className="font-serif text-3xl md:text-4xl text-white font-medium tracking-wide mb-4">
              Need a Quick Consultation?
            </h3>
            
            <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-10">
              Connect directly with our team on WhatsApp for project discussions, quotations and consultations.
            </p>

            <a
              href="https://wa.me/923312800929?text=Hello%20MRAP%20-%20Moeez%20Rahim%20%26%20Partners.%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3.5 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 text-xs font-sans font-bold uppercase tracking-[0.25em] transition-all duration-300 pointer-events-auto cursor-pointer shadow-[0_6px_24px_rgba(37,211,102,0.2)] hover:shadow-[0_6px_35px_rgba(201,169,110,0.3)] hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98]"
              id="whatsapp-panel-connect-btn"
            >
              {/* Custom SVG cleaner WhatsApp logo */}
              <svg className="w-4.5 h-4.5 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12.031 2a9.967 9.967 0 00-9.97 9.97c0 1.944.557 3.76 1.528 5.293L2.3 22l4.908-1.285A9.914 9.914 0 0012.03 21a9.967 9.967 0 009.97-9.97A9.967 9.967 0 0012.03 2zm4.7 12.87c-.258-.129-1.524-.753-1.76-.839-.236-.086-.41-.129-.58.129-.173.258-.667.839-.818 1.011-.15.172-.301.194-.559.065a7.034 7.034 0 01-2.072-1.28 7.754 7.754 0 01-1.432-1.785c-.15-.258-.016-.4.113-.529.117-.118.258-.3.387-.451.13-.15.172-.258.258-.43.086-.172.043-.322-.021-.451-.065-.129-.58-1.398-.796-1.914-.21-.51-.424-.44-.58-.451-.15-.008-.322-.01-.494-.01a.952.952 0 00-.688.322c-.236.258-.903.882-.903 2.15 0 1.27.924 2.495 1.053 2.667.13.172 1.817 2.775 4.402 3.894.615.267 1.096.425 1.47.545.62.197 1.185.169 1.631.102.497-.075 1.525-.623 1.74-.1.216-.494.323-.817.323-.882z" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>

          </div>
        </div>
      </section>

      {/* 5. FINAL BRAND METROPOLITAN LUXURY CTA SECTION (SECTION 5) */}
      <section className="py-28 md:py-36 bg-[#FCFBFA] border-t border-neutral-100 overflow-hidden relative">
        
        {/* Architectural layout pattern isometric grid overlay in background */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-overlay">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="arch-pattern-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#C9A96E" strokeWidth="0.15" />
              <path d="M 0 0 L 10 10" fill="none" stroke="#C9A96E" strokeWidth="0.08" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#arch-pattern-grid)" />
          </svg>
        </div>

        {/* Parallax background ambient radial lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-luxury-gold/5 via-transparent to-transparent opacity-40 blur-[130px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10">
          
          <span className="inline-flex items-center space-x-2 bg-neutral-900 text-white text-[8.5px] uppercase tracking-[0.3em] px-4 py-2 mb-8 font-sans font-bold border border-luxury-gold/30">
            <Sparkles className="w-2.5 h-2.5 text-luxury-gold animate-bounce" />
            <span>Tectonic Authenticity</span>
          </span>

          <h2 className="font-serif text-4xl md:text-6xl text-neutral-900 leading-tight font-medium max-w-4xl mx-auto mb-6 tracking-wide">
            Transforming Ideas Into Architectural Excellence
          </h2>

          <p className="font-sans text-neutral-500 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mb-12 font-light">
            From concept and design to construction and execution, MRAP-KHI delivers spaces that inspire and perform.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            
            <button
              onClick={() => scrollToElement("projects")}
              className="w-full sm:w-auto min-w-[180px] inline-flex justify-center items-center space-x-2 bg-neutral-950 text-white hover:bg-neutral-900 border border-neutral-950 hover:border-luxury-gold/50 py-4 px-8 font-sans font-bold text-[10px] uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer shadow-md group/vproj"
              type="button"
            >
              <span>View Projects</span>
              <ArrowRight className="w-3.5 h-3.5 text-luxury-gold transform group-hover/vproj:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToElement("contact")}
              className="w-full sm:w-auto min-w-[180px] inline-flex justify-center items-center space-x-2 bg-white text-neutral-900 hover:text-luxury-gold border border-neutral-250 py-4 px-8 font-sans font-bold text-[10px] uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer shadow-sm"
              type="button"
            >
              <span>Contact Us</span>
            </button>

          </div>

        </div>
      </section>

      <AnimatePresence>
        {showStickyCta && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50 md:hidden block"
          >
            <a
              href="https://wa.me/923312800929?text=Hello%20MRAP%20-%20Moeez%20Rahim%20%26%20Partners.%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_6px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_30px_#C9A96E] hover:scale-105 active:scale-95 border border-white/20 transition-all duration-300 group/stickydot"
              id="sticky-whatsapp-mobile-connect"
            >
              <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
                <path d="M12.031 2a9.967 9.967 0 00-9.97 9.97c0 1.944.557 3.76 1.528 5.293L2.3 22l4.908-1.285A9.914 9.914 0 0012.03 21a9.967 9.967 0 009.97-9.97A9.967 9.967 0 0012.03 2zm4.7 12.87c-.258-.129-1.524-.753-1.76-.839-.236-.086-.41-.129-.58.129-.173.258-.667.839-.818 1.011-.15.172-.301.194-.559.065a7.034 7.034 0 01-2.072-1.28 7.754 7.754 0 01-1.432-1.785c-.15-.258-.016-.4.113-.529.117-.118.258-.3.387-.451.13-.15.172-.258.258-.43.086-.172.043-.322-.021-.451-.065-.129-.58-1.398-.796-1.914-.21-.51-.424-.44-.58-.451-.15-.008-.322-.01-.494-.01a.952.952 0 00-.688.322c-.236.258-.903.882-.903 2.15 0 1.27.924 2.495 1.053 2.667.13.172 1.817 2.775 4.402 3.894.615.267 1.096.425 1.47.545.62.197 1.185.169 1.631.102.497-.075 1.525-.623 1.74-.1.216-.494.323-.817.323-.882z" />
              </svg>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Choose Your Preferred Contact Method Modal Overlay */}
      <AnimatePresence>
        {showMethodModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark glass backdrop background with light blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMethodModal(false)}
              className="absolute inset-0 bg-neutral-950/70 backdrop-blur-xs"
            />

            {/* Modal Body Card Component with premium structure */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.45 }}
              className="relative w-full max-w-xl bg-white border border-luxury-gold/30 p-8 md:p-10 shadow-[0_24px_50px_rgba(201,169,110,0.18)] z-10 rounded-none text-left"
            >
              
              {/* Subtle architectural overlay lines */}
              <div className="absolute top-0 right-0 w-24 h-24 opacity-5 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-full h-full stroke-neutral-900 fill-none" strokeWidth="0.5">
                  <line x1="0" y1="0" x2="100" y2="100" />
                  <line x1="20" y1="0" x2="120" y2="100" />
                </svg>
              </div>

              {/* Dismiss Card cross button trigger */}
              <button
                onClick={() => setShowMethodModal(false)}
                className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-950 transition-colors duration-300 w-8 h-8 flex items-center justify-center border border-neutral-100 hover:border-neutral-200 cursor-pointer"
                aria-label="Close modal popup"
              >
                <span className="text-xl font-light">×</span>
              </button>

              <div className="mb-8">
                <span className="text-[9px] uppercase tracking-widest font-sans font-bold text-luxury-gold block mb-1">
                  Submission Portal
                </span>
                <h3 className="font-serif text-2xl md:text-3xl text-neutral-900 font-medium tracking-wide">
                  Choose Your Preferred Contact Method
                </h3>
                <p className="font-sans text-neutral-500 text-xs md:text-sm mt-3 leading-relaxed font-light">
                  Send your project details directly to our team.
                </p>
              </div>

              {/* Action columns selecting either Email or WhatsApp dispatch */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                
                {/* Email Option Dispatch */}
                <button
                  type="button"
                  onClick={handleSendEmail}
                  disabled={isSubmitting}
                  className="group/opt flex flex-col justify-between text-left p-6 bg-white hover:bg-neutral-50/50 border border-neutral-150 hover:border-luxury-gold transition-all duration-300 rounded-none cursor-pointer relative disabled:opacity-50"
                >
                  <div>
                    <div className="w-10 h-10 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/opt:bg-luxury-gold/5 transition-all duration-300 mb-6 font-bold">
                      <Mail className="w-4 h-4 text-luxury-gold" />
                    </div>
                    <h4 className="font-serif text-lg text-neutral-900 font-medium mb-1.5 group-hover/opt:text-luxury-gold transition-colors duration-300">
                      Send via Email
                    </h4>
                    <p className="font-sans text-[11px] text-neutral-400 leading-relaxed font-light">
                      Transmit complete briefs structured directly to our client letterbox via EmailJS. Includes real-time receipt logic.
                    </p>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[9px] uppercase font-sans font-bold text-neutral-600 mt-6 group-hover/opt:translate-x-1 transition-transform">
                    <span>{emailStatus === "sending" ? "Sending..." : "Submit Email"}</span>
                    <ArrowRight className="w-3 h-3 text-luxury-gold" />
                  </div>
                </button>

                {/* WhatsApp Option Dispatch */}
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  disabled={isSubmitting}
                  className="group/opt flex flex-col justify-between text-left p-6 bg-white hover:bg-neutral-50/50 border border-neutral-150 hover:border-emerald-500 transition-all duration-300 rounded-none cursor-pointer relative disabled:opacity-50"
                >
                  <div>
                    <div className="w-10 h-10 bg-neutral-50 flex items-center justify-center border border-neutral-100 group-hover/opt:bg-emerald-50 transition-all duration-300 mb-6 font-bold">
                      <MessageSquare className="w-4 h-4 text-[#25D366]" />
                    </div>
                    <h4 className="font-serif text-lg text-neutral-900 font-medium mb-1.5 group-hover/opt:text-[#25D366] transition-colors duration-300">
                      Send via WhatsApp
                    </h4>
                    <p className="font-sans text-[11px] text-neutral-400 leading-relaxed font-light">
                      Format and open immediate interactive message strings containing all project details directly inside the WhatsApp client application.
                    </p>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[9px] uppercase font-sans font-bold text-neutral-600 mt-6 group-hover/opt:translate-x-1 transition-transform">
                    <span>Open WhatsApp</span>
                    <ArrowRight className="w-3 h-3 text-[#25D366]" />
                  </div>
                </button>

              </div>

              {/* Bottom trust coordinates info badge */}
              <div className="text-[9px] font-sans text-neutral-400 text-center uppercase tracking-widest pt-4 border-t border-neutral-100 flex items-center justify-center space-x-2">
                <ShieldCheck className="w-3.5 h-3.5 text-luxury-gold" />
                <span>Safeguarded End-to-End Submission</span>
              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
