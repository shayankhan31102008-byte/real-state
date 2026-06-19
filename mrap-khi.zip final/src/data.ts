import { Project, Service, ProcessStep, Testimonial, WhyChooseUsItem } from "./types";

export const SERVICES: Service[] = [
  {
    id: "residential-arc",
    title: "Residential Architecture",
    description: "Creating generational private estates and luxury villas characterized by bespoke structural forms, passive thermal control, and seamless integration between indoor sanctuaries and outdoor vistas.",
    features: ["Custom Estate Outlining", "Cantilever & Monolithic Engineering", "Passive Solar & Wind-Tunnel Design", "Karachi Coastline Structural Resilience"]
  },
  {
    id: "commercial-arc",
    title: "Commercial Architecture",
    description: "Designing corporate landmarks, dynamic retail institutions, and public structures that redefine the urban fabric, blending exceptional spatial efficiency with highly corporate aesthetics.",
    features: ["Double-Height Atriums", "Curtain Wall Glazing Systems", "High-Traffic Optimization", "LEED-Grade Sustainable Frameworks"]
  },
  {
    id: "office-interior",
    title: "Office Interior Design",
    description: "Transforming corporate workspaces into high-performance environments that promote productivity, biophilic well-being, and brand prestige with rich bespoke furnishings.",
    features: ["Acoustic Ceiling Engineering", "Smart Ergonomic Integration", "Biophilic Micro-Gardens", "Bespoke Boardrooms & Executive Lounges"]
  },
  {
    id: "luxury-interior",
    title: "Luxury Interior Design",
    description: "Detailed tactile curations featuring premium imported marbles, brushed gold finishes, custom leather cladding, and lighting designs designed for emotional resonance.",
    features: ["Bespoke Millwork Selection", "Architectural Lighting Mapping", "Imported Onyx & Brass Details", "Curated Palette Harmonies"]
  },
  {
    id: "construction-mgmt",
    title: "Construction Management",
    description: "Elite project superintendency ensuring meticulous architectural integrity, strict safety, cost transparency, and continuous supervision from groundbreaking to finishes.",
    features: ["Real-time Cost Ledgering", "Subcontractor Calibration", "Heavy Structural Auditing", "Phase-Gate Quality Assurance"]
  },
  {
    id: "design-build",
    title: "Design & Build Solutions",
    description: "Unified, single-point-of-contact system incorporating our architecture and construction branches to reduce pricing overheads and eliminate project friction.",
    features: ["Cohesive Single-Contract Flow", "Accelerated Schedule Control", "Early Cost Substantiation", "Direct Craftsmanship Handshake"]
  },
  {
    id: "turnkey-execution",
    title: "Turnkey Project Execution",
    description: "Complete, hands-free delivery of your asset. We manage all municipality approvals (KBCA, DHA, CBC), material procurement, civil works, and final high-end décor styling.",
    features: ["KBCA, CBC, DHA Licensing & Approvals", "Global Logistics & Custom Clearances", "Sourcing of Italian Millwork & German Fixtures", "Bespoke Move-In Handover Ready"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    name: "HBL Asset Management Office",
    category: "Interior Design",
    location: "Block 4, Clifton, Karachi",
    area: "9,200 Sq. Ft.",
    year: "2024",
    image: "https://i.ibb.co/NdjKfK2p/HBL-Asset-Management-Office-Interior-Design-A-contemporary-corporate-workspace-designed-with-cl.jpg",
    images: [
      "https://i.ibb.co/NdjKfK2p/HBL-Asset-Management-Office-Interior-Design-A-contemporary-corporate-workspace-designed-with-cl.jpg",
      "https://iili.io/CxEOsff.jpg",
      "https://iili.io/CxEetEJ.jpg",
      "https://iili.io/CxEv9Fj.jpg",
      "https://iili.io/CxE80LF.jpg"
    ],
    description: "A contemporary corporate workspace designed with clean lines, functional ergonomics, premium biophilic structures, and curated modern partitions. Specially configured for HBL Asset Management's elite headquarter operations.",
    filterTags: ["Commercial", "Interior Design"]
  },
  {
    id: "proj-2",
    name: "Malir Land & Cantonment Club Gymnasium",
    category: "Design & Execution",
    location: "Malir Cantt, Karachi",
    area: "11,500 Sq. Ft.",
    year: "2025",
    image: "https://iili.io/CxEgg2a.jpg",
    images: [
      "https://iili.io/CxEgg2a.jpg",
      "https://iili.io/CxE4BVI.jpg",
      "https://iili.io/CxEiMRs.jpg"
    ],
    description: "Multi-level athletic complex showcasing bespoke acoustic panel ceilings, high-volume atmospheric ventilation systems, heavy-load reinforced flooring, and premium industrial fitness features.",
    filterTags: ["Commercial", "Construction"]
  },
  {
    id: "proj-3",
    name: "Coffee Shop at Malir Land & Cantonment Club",
    category: "Design & Execution",
    location: "Malir Cantt, Karachi",
    area: "3,400 Sq. Ft.",
    year: "2025",
    image: "https://iili.io/CxEtLH7.md.jpg",
    images: [
      "https://iili.io/CxEtLH7.md.jpg",
      "https://iili.io/CxEptdQ.jpg",
      "https://iili.io/CxEy7v2.md.jpg",
      "https://iili.io/CxEyZnn.jpg",
      "https://iili.io/CxG9gVe.jpg"
    ],
    description: "An elegant social layout and hospitality environment featuring hand-brushed raw oak timber elements, continuous gold contour lighting, cozy conversation corners, and premium natural stone counters.",
    filterTags: ["Commercial", "Interior Design", "Construction"]
  },
  {
    id: "proj-4",
    name: "Contemporary Luxury Residence",
    category: "Residential Architecture",
    location: "DHA Phase VI, Karachi",
    area: "10,000 Sq. Ft.",
    year: "2024",
    image: "https://i.ibb.co/FbtDKJ5y/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite-1.jpg",
    images: [
      "https://i.ibb.co/FbtDKJ5y/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite-1.jpg",
      "https://i.ibb.co/spRzgVz9/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite.jpg",
      "https://i.ibb.co/yFrLGBVJ/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite-2.jpg"
    ],
    description: "A contemporary residence designed with clean geometry, natural stone textures and warm architectural lighting. Structured around a seamless glass courtyard protecting indoor privacy while expanding spatial volume.",
    filterTags: ["Residential", "Construction"]
  },
  {
    id: "proj-5",
    name: "LUXURY VILLA",
    category: "Commercial Interior Design",
    location: "KDA Scheme 1, Karachi",
    area: "14,000 Sq. Ft.",
    year: "2024",
    image: "https://i.ibb.co/39RkMykN/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-1.webp",
    images: [
      "https://i.ibb.co/39RkMykN/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-1.webp",
      "https://i.ibb.co/S4Hqzpmj/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-2.webp",
      "https://i.ibb.co/1GtcM9G2/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-3.webp",
      "https://i.ibb.co/ynTXD4Vt/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot.webp",
      "https://i.ibb.co/FqHCpJm2/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-4.webp"
    ],
    description: "Prism-shaped vacation estate designed with towering glazed timber facades, triple-height lounge zones, suspended fireplace elements, and panoramic vistas integrating pristine garden features.",
    filterTags: ["Residential", "Interior Design", "Commercial"]
  },
  {
    id: "proj-6",
    name: "Modern Clean Exterior Design",
    category: "Residential Design",
    location: "DHA Phase VIII, Karachi",
    area: "12,000 Sq. Ft.",
    year: "2025",
    image: "https://i.ibb.co/tw4rxqmP/2022-3.webp",
    images: [
      "https://i.ibb.co/tw4rxqmP/2022-3.webp",
      "https://i.ibb.co/j9Q4PBTB/2022.webp",
      "https://i.ibb.co/HTzsHDhG/2022-1.webp"
    ],
    description: "An elegant, monolithic exterior with crisp minimalist structural planes, protective recessed fenestration, elegant integrated uplighting, and a climate-defying white plaster finish perfectly suited for the coastal atmosphere.",
    filterTags: ["Residential", "Construction"]
  },
  {
    id: "proj-7",
    name: "FINE INDUSTRY PVT.LTD",
    category: "A vertically integrated mixed-use development on 400 sq.yd.",
    location: "S.I.T.E, Karachi",
    area: "400 Sq. Yd.",
    year: "2025",
    image: "https://res.cloudinary.com/dprda47jj/video/upload/lv_7562585998421413173_20260402204239_nfdtje.jpg",
    images: [
      "https://res.cloudinary.com/dprda47jj/video/upload/lv_7562585998421413173_20260402204239_nfdtje.jpg"
    ],
    description: "A vertically integrated mixed-use industrial development on a 400 sq.yd. footprint. This design structure synthesizes ultra-efficient spatial plans, fluid vertical circulation, and passive atmospheric systems, ensuring highly customized and professional operations.",
    filterTags: ["Commercial", "Construction"],
    isVideo: true,
    videoUrl: "https://res.cloudinary.com/dprda47jj/video/upload/lv_7562585998421413173_20260402204239_nfdtje.mp4",
    badge: "Video Showcase"
  },
  {
    id: "proj-8",
    name: "Private Residence",
    category: "A contemporary residence designed with clean geometry",
    location: "PECHS, Karachi",
    area: "8,500 Sq. Ft.",
    year: "2025",
    image: "https://i.ibb.co/39RkMykN/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-1.webp",
    images: [
      "https://i.ibb.co/39RkMykN/2022-Vacation-House-archidaily-architecturelovers-architecture-archilovers-architecturephot-1.webp"
    ],
    description: "This contemporary residential landmark explores the delicate structural play between massive solid volumes and transparent glass interfaces. It forms a clean, timeless architectural facade while maintaining luxurious ventilation, indoor privacy, and absolute passive thermal control.",
    filterTags: ["Residential", "Construction"],
    isVideo: true,
    videoUrl: "https://res.cloudinary.com/dprda47jj/video/upload/v1781878234/A_contemporary_residence_designed_with_clean_geometry_natural_stone_textures_and_warm_architec_b8zqye.mp4",
    badge: "Video Showcase"
  }
];

export const TIMELINE_STEPS: ProcessStep[] = [
  {
    stepNum: "Step 01",
    title: "Consultation",
    description: "Deep dive discussions to catalog programmatic needs, lifestyle desires, budget frameworks, and site physical audits.",
    details: ["Aesthetic & Space Discovery", "Zoning Restrictions Overview", "Budget Range Mapping", "Site Orientation Analysis"]
  },
  {
    stepNum: "Step 02",
    title: "Concept Design",
    description: "Translating conversations into first-draft masses, 3D renderings, floor plan layouts, and physical material materialization moodboards.",
    details: ["Volumetric Massing Study", "Luxury Material Pairings", "Photo-Real 3D Virtual Renderings", "Spatial Circulation Mapping"]
  },
  {
    stepNum: "Step 03",
    title: "Planning & Approvals",
    description: "Compiling precise structural drawings and navigating administrative channels for licensing across Karachi municipal entities.",
    details: ["DHA, KBCA, CBC Structural Dossiers", "Seismic & Wind Load Calculations", "MEP Engineering Execution Drafts", "Sewer & Power Integration Approvals"]
  },
  {
    stepNum: "Step 04",
    title: "Execution",
    description: "Mobilization of our premium artisans, concrete steel superintendency, global materials sourcing, and direct field engineering.",
    details: ["Premium Concrete Formwork Sourcing", "Global Procurements Logistics", "Dedicated Project Engineering Supervision", "High-End Millwork & Fit-out Installation"]
  },
  {
    stepNum: "Step 05",
    title: "Delivery",
    description: "The pristine reveal. Clean structural testing, deep cosmetic staging, automated controls orientation, and final hand-over keys ceremony.",
    details: ["Full Diagnostic Operations Run", "Surface Polish & Cosmetic Staging", "Smart Automation Controls Handover", "Gold-Key Premium Moving-In Ceremony"]
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "why-1",
    title: "Experienced Team",
    description: "Led by Moeez Rahim, our studio features highly trained structural engineers, interior specialists, and custom site superintendents with combined decades of premium development experience."
  },
  {
    id: "why-2",
    title: "Turnkey Solutions",
    description: "Zero stress for our clientele. We cover every imaginable phase, from high-concept design, administrative approvals, global luxury finishes importing, to structural concrete execution."
  },
  {
    id: "why-3",
    title: "Quality Construction",
    description: "We enforce high structural safety metrics. Utilizing premium-grade steel, premium high-strength concrete mixes, and dual waterproofing protocols tailored for Karachi’s coastal humidity and salinity."
  },
  {
    id: "why-4",
    title: "Modern Design Approach",
    description: "A meticulous design language honoring minimalism, architectural geometry, honest luxury materials, passive environmental structures, and innovative user-centric flow."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Tariq Mahmood",
    role: "Chairman",
    company: "Mahmood Holdings",
    quote: "Moeez Rahim & Partners did not just build our corporate lobby; they created an architectural monument that commands respect from every client crossing our doors. The concrete work is pristine.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Ayesha Jahangir",
    role: "Homeowner",
    company: "DHA Phase 8 Estate",
    quote: "Building a luxury home in Karachi can be chaotic, but MRAP-KHI made it an absolute dream. Their Turnkey model is exceptional. Every detail, from the massive glazed windows to the onyx bathrooms, was flawlessly executed.",
    rating: 5
  },
  {
    id: "test-3",
    name: "Zayn Siddiqui",
    role: "Managing Director",
    company: "Apex Tech Ventures",
    quote: "The programmatic division of workspaces they created in Stellaris HQ boosted team morale and flow instantly. They masterfully balanced bold minimalist design with strict local code compliance.",
    rating: 5
  },
  {
    id: "test-4",
    name: "Dr. Maryam Farooq",
    role: "Proprietor",
    company: "Farooq Orthodontics Clinic",
    quote: "The attention to lighting aesthetics and noise isolation in our boutique medical plaza is superb. High-end, clean, timeless. Moeez Rahim is a true genius.",
    rating: 5
  }
];
