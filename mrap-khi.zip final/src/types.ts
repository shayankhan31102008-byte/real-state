export interface Project {
  id: string;
  name: string;
  category: string;
  location: string;
  area: string;
  year: string;
  image: string;
  images: string[];
  description: string;
  filterTags: string[]; // Explicitly match filter titles: Residential, Commercial, Interior Design, Construction
  isVideo?: boolean;
  videoUrl?: string;
  badge?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface ProcessStep {
  stepNum: string;
  title: string;
  description: string;
  details: string[];
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  quote: string;
  rating: number;
}
