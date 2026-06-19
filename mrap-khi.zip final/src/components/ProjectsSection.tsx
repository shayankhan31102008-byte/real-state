import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { Project } from "../types";
import { X, ArrowRight, MapPin, Maximize2, Layers, ChevronLeft, ChevronRight, Move, Calendar, Sparkles } from "lucide-react";
import gsap from "gsap";

interface PremiumVideoPlayerProps {
  videoUrl: string;
  poster: string;
}

function PremiumVideoPlayer({ videoUrl, poster }: PremiumVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(true); // Default to muted autoplay
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    if (videoRef.current) {
      videoRef.current.load();
      // Auto-play the video when selected in lightbox/modal
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  }, [videoUrl]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.log(err));
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTime = parseFloat(e.target.value);
    videoRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    const nextMute = !isMuted;
    videoRef.current.muted = nextMute;
    setIsMuted(nextMute);
  };

  const handleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      containerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const formatTime = (time: number) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div ref={containerRef} className="relative w-full h-full bg-black flex flex-col justify-end group/player overflow-hidden select-none">
      {/* HTML5 video element */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={poster}
        playsInline
        webkit-playsinline="true"
        preload="auto"
        muted={isMuted}
        className="w-full h-full object-cover"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onClick={handlePlayPause}
      />

      {/* Central play trigger on initial state */}
      {!isPlaying && (
        <button 
          onClick={handlePlayPause}
          className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-neutral-900/90 hover:bg-neutral-950 border border-luxury-gold flex items-center justify-center text-luxury-gold shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 z-20"
          type="button"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-0.5">
            <path d="M8 5v14l11-7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {/* Premium custom overlay controls footer */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/95 via-black/70 to-transparent flex flex-col gap-3.5 opacity-0 group-hover/player:opacity-100 focus-within:opacity-100 transition-opacity duration-300 z-10">
        
        {/* Progress Bar slider */}
        <div className="flex items-center w-full">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 bg-neutral-700 appearance-none rounded-lg cursor-pointer accent-luxury-gold outline-none"
            style={{
              background: `linear-gradient(to right, #C9A96E 0%, #C9A96E ${(currentTime / (duration || 1)) * 100}%, #4b5563 ${(currentTime / (duration || 1)) * 100}%, #4b5563 100%)`
            }}
          />
        </div>

        {/* Action button rows */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-5">
            {/* Play/Pause icon button */}
            <button 
              onClick={handlePlayPause}
              className="text-white hover:text-luxury-gold focus:outline-none transition-colors cursor-pointer"
              type="button"
            >
              {isPlaying ? (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>

            {/* Mute button */}
            <button 
              onClick={handleMuteToggle}
              className="text-white hover:text-luxury-gold focus:outline-none transition-colors cursor-pointer"
              type="button"
            >
              {isMuted ? (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM12 4L9.91 6.09 12 8.18V4zm-8 4v8h4l5 5V3L8 8H4zm14.3.3c1.55 1.55 2.7 3.5 2.7 5.7s-1.15 4.15-2.7 5.7l1.4 1.4c2-2 3.3-4.65 3.3-7.1 0-2.45-1.3-5.1-3.3-7.1l-1.4 1.4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                </svg>
              )}
            </button>

            {/* Time Indicator */}
            <span className="text-[10px] font-mono text-neutral-300">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div>
            {/* Fullscreen button */}
            <button 
              onClick={handleFullscreen}
              className="text-white hover:text-luxury-gold focus:outline-none transition-colors cursor-pointer"
              type="button"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2">
                <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  key?: string;
  project: Project;
  onClick: () => void;
  getMasonryHeightClass: (id: string) => string;
}

function ProjectCard({ project, onClick, getMasonryHeightClass }: ProjectCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (project.isVideo && videoRef.current) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Autoplay play failed: ", err);
      });
    }
  };

  const handleMouseLeave = () => {
    if (project.isVideo && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTouchStart = () => {
    if (project.isVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(() => {});
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      className={`project-card-animate group relative w-full overflow-hidden cursor-pointer bg-neutral-950 border border-neutral-150 transition-all duration-500 hover:shadow-[0_0_24px_rgba(201,169,110,0.35)] ${getMasonryHeightClass(
        project.id
      )}`}
      id={`projects-card-${project.id}`}
    >
      {/* Background Media Container */}
      <div className="absolute inset-0 w-full h-full bg-neutral-950 overflow-hidden">
        {!project.isVideo ? (
          <img
            src={project.image}
            alt={project.name}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover opacity-85 group-hover:opacity-40 group-hover:scale-[1.06] transition-all duration-[1200ms] ease-out"
          />
        ) : (
          <div className="w-full h-full relative">
            {/* Fallback frame image */}
            <img
              src={project.image}
              alt={project.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-750 ease-out ${
                isPlaying ? "opacity-0" : "opacity-80 group-hover:opacity-30"
              }`}
            />
            {/* Direct video tag with muted loop properties */}
            <video
              ref={videoRef}
              src={project.videoUrl}
              loop
              muted
              playsInline
              webkit-playsinline="true"
              preload="metadata"
              className={`w-full h-full object-cover transition-all duration-1000 ease-out ${
                isPlaying ? "opacity-85 group-hover:opacity-35 scale-[1.04]" : "opacity-0 scale-100"
              }`}
            />
          </div>
        )}
      </div>

      {/* Luxury Badges and Overlay labels */}
      <div className="absolute top-5 left-5 z-20 flex flex-col items-start gap-2">
        {project.badge && (
          <span className="bg-luxury-gold text-black border border-luxury-gold font-sans font-bold text-[8.5px] uppercase tracking-[0.25em] px-3 py-1 text-xs shadow-md flex items-center gap-1.5 leading-none">
            <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
            {project.badge}
          </span>
        )}
        <span className="bg-white/95 border border-neutral-200 text-neutral-900 font-sans font-bold text-[9px] uppercase tracking-[0.25em] px-3.5 py-1.5 shadow-sm">
          {project.area}
        </span>
      </div>

      {/* Exclusive hover gold framing border line */}
      <div className="absolute inset-4 border border-luxury-gold/0 group-hover:border-luxury-gold/30 transition-all duration-700 pointer-events-none" />

      {/* Gold glow outline indicator on hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-luxury-gold/15 transition-all duration-500 pointer-events-none" />

      {/* Absolute Maximize Zoom Icon */}
      <div className="absolute top-5 right-5 z-20 opacity-0 group-hover:opacity-100 transition-all duration-[400ms] bg-neutral-900/90 text-white p-2.5 border border-white/20">
        {project.isVideo ? (
          <div className="flex items-center space-x-1">
            <span className="text-[8.5px] font-sans font-bold uppercase tracking-wider text-luxury-gold mr-1">PLAY SHOWCASE</span>
            <Maximize2 className="w-3.5 h-3.5 text-luxury-gold" />
          </div>
        ) : (
          <Maximize2 className="w-3.5 h-3.5 text-luxury-gold" />
        )}
      </div>

      {/* Video Overlay play icon (Initial State) */}
      {project.isVideo && !isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none group-hover:scale-[1.08] transition-transform duration-500">
          <div className="w-14 h-14 rounded-full bg-black/75 backdrop-blur-sm border border-luxury-gold/45 flex items-center justify-center shadow-lg transition-transform duration-300">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-luxury-gold fill-current ml-0.5">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Bottom Info Overlay */}
      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-transparent p-6 md:p-8 flex flex-col justify-end z-20">
        <span className="text-[10px] uppercase tracking-[0.3em] text-luxury-gold font-sans font-bold mb-1 translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
          {project.category}
        </span>
        <h3 className="font-serif text-xl md:text-2xl text-white font-medium mb-1 tracking-wide translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          {project.name}
        </h3>
        <div className="flex items-center space-x-1.5 text-neutral-300 text-xs font-light opacity-0 group-hover:opacity-100 transition-all duration-500 pt-2 border-t border-white/10 mt-2">
          <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
          <span>{project.location}</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("All Projects");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  // Before & After Slider State
  const sliderRef = useRef<HTMLDivElement>(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const categories = ["All Projects", "Residential", "Commercial", "Interior Design", "Construction"];

  const filteredProjects = activeFilter === "All Projects"
    ? PROJECTS
    : PROJECTS.filter(p => p.filterTags.includes(activeFilter));

  // Trigger fine GSAP animation on filter change
  useEffect(() => {
    if (cardsContainerRef.current) {
      const cards = cardsContainerRef.current.querySelectorAll(".project-card-animate");
      gsap.fromTo(cards, 
        { 
          opacity: 0, 
          y: 30,
          scale: 0.97
        }, 
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.65, 
          stagger: 0.08, 
          ease: "power3.out" 
        }
      );
    }
  }, [activeFilter]);

  // Handle Before & After interaction coordinates
  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleSliderMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches[0]) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Attach global mouseup/move listeners when dragging to prevent boundary gets or stuck states
  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  // Open Project Modal and reset image slider index
  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setActiveImageIndex(0);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setActiveImageIndex((prev) => 
      prev === 0 ? selectedProject.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setActiveImageIndex((prev) => 
      prev === selectedProject.images.length - 1 ? 0 : prev + 1
    );
  };

  // Grid/Aspect ratio styling configurations to create a luxury masonry feel
  const getMasonryHeightClass = (id: string): string => {
    switch (id) {
      case "proj-1": return "col-span-1 md:col-span-1 lg:col-span-2 h-[380px] md:h-[480px]";
      case "proj-2": return "col-span-1 h-[380px] md:h-[480px]";
      case "proj-3": return "col-span-1 h-[380px] md:h-[420px]";
      case "proj-4": return "col-span-1 md:col-span-1 lg:col-span-2 h-[380px] md:h-[420px]";
      case "proj-5": return "col-span-1 md:col-span-1 lg:col-span-2 h-[380px] md:h-[460px]";
      case "proj-6": return "col-span-1 h-[380px] md:h-[460px]";
      case "proj-7": return "col-span-1 md:col-span-1 lg:col-span-2 h-[380px] md:h-[480px]";
      case "proj-8": return "col-span-1 h-[380px] md:h-[480px]";
      default: return "col-span-1 h-[380px] md:h-[400px]";
    }
  };

  return (
    <div className="bg-[#FFFFFF]" id="projects">
      {/* SECTION 1: OUR PROJECTS */}
      <section className="py-24 md:py-32 border-b border-neutral-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-10 mb-20">
            <div className="max-w-2xl">
              <span className="text-[11px] uppercase tracking-[0.45em] text-luxury-gold font-sans font-bold mb-4 block animate-pulse">
                EXCLUSIVE ARCHIVE
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-neutral-900 leading-tight font-medium" id="projects-heading">
                Our Projects
              </h2>
              <p className="font-sans text-neutral-500 text-sm md:text-base font-light mt-4 leading-relaxed">
                A showcase of our architecture, interior design and construction excellence across residential, commercial and lifestyle spaces.
              </p>
              <div className="w-20 h-[1.5px] bg-luxury-gold mt-6" />
            </div>

            {/* Premium Category Filter Tabs */}
            <div className="flex flex-wrap gap-2.5 max-w-2xl">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] font-sans font-bold transition-all duration-300 cursor-pointer border rounded-none focus:outline-none ${
                    activeFilter === cat
                      ? "bg-neutral-900 text-white border-neutral-900 shadow-md scale-[1.03]"
                      : "bg-[#FAFAFA] text-neutral-600 border-neutral-200 hover:border-neutral-400 hover:text-neutral-950"
                  }`}
                  id={`projects-filter-${cat.toLowerCase().replace(" ", "-")}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Layout Grid */}
          <div
            ref={cardsContainerRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            id="projects-masonry-grid"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => openProjectModal(project)}
                getMasonryHeightClass={getMasonryHeightClass}
              />
            ))}
          </div>

          {/* Fine print footnote */}
          <div className="mt-16 text-center">
            <p className="font-sans text-xs text-neutral-400 font-light max-w-md mx-auto">
              Our continuous portfolio covers award-winning structural landmarks. Real blueprint documents are shared upon verified private corporate requests.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: BEFORE & AFTER TRANSFORMATIONS */}
      <section className="py-24 md:py-32 bg-[#FAF9F6] border-b border-neutral-100 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-luxury-gold font-sans font-bold mb-3.5 block">
              EXECUTION REALIZED
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-neutral-900 font-medium leading-tight">
              Before & After Transformations
            </h2>
            <p className="font-sans text-neutral-500 text-sm md:text-base font-light mt-4 leading-relaxed">
              Witness the impact of thoughtful design, strategic planning and quality execution.
            </p>
            <div className="w-16 h-[1.5px] bg-luxury-gold mx-auto mt-6" />
          </div>

          {/* High-End Slider Container */}
          <div className="max-w-4xl mx-auto bg-white p-4 border border-neutral-200/60 shadow-xl relative">
            <div 
              ref={sliderRef}
              className="relative aspect-[16/10] w-full overflow-hidden cursor-ew-resize select-none border border-neutral-100"
              onMouseDown={(e) => {
                setIsDragging(true);
                handleSliderMove(e.clientX);
              }}
              onTouchStart={(e) => {
                setIsDragging(true);
                if (e.touches[0]) {
                  handleSliderMove(e.touches[0].clientX);
                }
              }}
            >
              {/* Before (Under Construction / Incomplete) Image Layer - Base layer on the left side of partition */}
              <img 
                src="https://i.ibb.co/W42ZXwgP/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite-3.jpg" 
                alt="Before" 
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                draggable={false}
              />
              
              {/* Label Left (Before) */}
              <div className="absolute top-4 left-4 z-20 bg-neutral-950/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 text-white font-mono text-[10px] uppercase tracking-wider select-none pointer-events-none">
                Before
              </div>

              {/* After (Completed Final House) Image Layer - Reveals from right side to slider partition using clip-path */}
              <img 
                src="https://i.ibb.co/xqJTj2wb/A-contemporary-residence-designed-with-clean-geometry-natural-stone-textures-and-warm-archite-4.jpg" 
                alt="After" 
                referrerPolicy="no-referrer"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                style={{ 
                  clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)`
                }}
                draggable={false}
              />

              {/* Label Right (After) */}
              <div className="absolute top-4 right-4 z-20 bg-luxury-gold/90 backdrop-blur-md px-3.5 py-1.5 border border-white/10 text-white font-mono text-[10px] uppercase tracking-wider select-none pointer-events-none">
                After
              </div>

              {/* Interactive Drag Bar divider line */}
              <div 
                className="absolute inset-y-0 z-30 w-[2px] bg-luxury-gold pointer-events-none shadow-[0_0_12px_rgba(201,169,110,0.8)]"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Gold Drag Handle badge */}
                <div className="absolute top-1/2 -left-5 -translate-y-1/2 w-10 h-10 bg-[#FAF9F6] border-2 border-luxury-gold rounded-full flex items-center justify-center shadow-lg cursor-ew-resize hover:scale-105 active:scale-95 transition-transform duration-200">
                  <Move className="w-4 h-4 text-neutral-900" />
                </div>
              </div>
            </div>

            {/* Instruction footnote to help premium users */}
            <div className="pt-4 text-center text-[11px] text-neutral-400 font-sans tracking-widest uppercase">
              ← Drag slider handle to compare structural work →
            </div>
          </div>

          {/* Luxury Caption Card */}
          <div className="mt-12 text-center max-w-2xl mx-auto">
            <span className="text-neutral-800 font-serif italic text-lg md:text-xl block leading-relaxed px-5">
              "From concept to completion, we transform ordinary spaces into timeless architectural experiences."
            </span>
            <div className="w-12 h-[1px] bg-neutral-300 mx-auto mt-6" />
          </div>

        </div>
      </section>

      {/* FULL-FIDELITY PROJECT LIGHTBOX PORTFOLIO MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8 lg:p-12"
            onClick={() => setSelectedProject(null)}
            id="project-details-modal"
          >
            {/* Modal Body container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 30 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border border-neutral-200 w-full max-w-6xl overflow-hidden shadow-2xl relative grid grid-cols-1 lg:grid-cols-12"
              onClick={(e) => e.stopPropagation()} // retain clicks inside
            >
              {/* Close Button placed on top right */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-30 bg-neutral-950 text-white hover:bg-luxury-gold border border-white/10 p-3 shadow-md transition-colors duration-300 focus:outline-none cursor-pointer"
                id="modal-close-btn"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT SIDE: MULTI-IMAGE CAROUSEL LIGHTBOX VIEW OR PREMIUM VIDEO PLAYER */}
              <div className="lg:col-span-7 h-96 lg:h-[600px] relative bg-neutral-950 flex flex-col justify-between group">
                {selectedProject.isVideo ? (
                  <PremiumVideoPlayer videoUrl={selectedProject.videoUrl || ""} poster={selectedProject.image} />
                ) : (
                  <>
                    {/* Active Image slider */}
                    <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                      <img
                        src={selectedProject.images[activeImageIndex]}
                        alt={`${selectedProject.name} view ${activeImageIndex + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-all duration-700 ease-in-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
                    </div>

                    {/* Left Arrow overlay */}
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-2.5 border border-white/10 hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300 focus:outline-none cursor-pointer"
                      aria-label="Previous view"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    {/* Right Arrow overlay */}
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/50 text-white p-2.5 border border-white/10 hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300 focus:outline-none cursor-pointer"
                      aria-label="Next view"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Bottom Left Badge of active image coordinates */}
                    <div className="absolute bottom-5 left-5 z-20 bg-neutral-950/80 backdrop-blur-sm px-3.5 py-1.5 text-[10px] uppercase tracking-widest text-[#FAF9F6] border border-white/15 select-none">
                      IMAGE {activeImageIndex + 1} OF {selectedProject.images.length}
                    </div>
                  </>
                )}
              </div>

              {/* RIGHT SIDE: COMPLETE CORPORATE EDITORIAL SPEC SHEET */}
              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between h-[500px] lg:h-[600px] overflow-y-auto bg-white">
                <div>
                  <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.35em] text-luxury-gold font-sans font-bold mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>PORTFOLIO IDENTIFIER</span>
                  </div>

                  <h3 className="font-serif text-2xl lg:text-3xl text-neutral-900 font-medium mb-6 leading-snug">
                    {selectedProject.name}
                  </h3>

                  {/* Spec Sheets Bento details */}
                  <div className="grid grid-cols-2 gap-5 border-t border-b border-neutral-100 py-6 mb-6">
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-0.5">CATEGORY</span>
                      <span className="font-sans text-xs uppercase tracking-wider text-neutral-800 font-bold block">
                        {selectedProject.category}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-0.5">FIRM SECTOR</span>
                      <span className="font-sans text-xs uppercase tracking-wider text-neutral-800 font-bold block">
                        {selectedProject.filterTags.join(" / ")}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-0.5">PROGRAMMATIC SPEC</span>
                      <span className="font-sans text-xs text-neutral-800 font-bold block">
                        {selectedProject.area}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-0.5">DELIVERY STATUS</span>
                      <span className="font-sans text-xs uppercase tracking-wider text-neutral-800 font-bold block flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-luxury-gold mr-1 inline-block" />
                        <span>COMPLETED {selectedProject.year}</span>
                      </span>
                    </div>
                    <div className="col-span-2 pt-1">
                      <span className="text-[9px] uppercase tracking-wider text-neutral-400 block mb-1">COORDINATE ADDRESS</span>
                      <div className="flex items-center space-x-1.5 text-neutral-850 text-xs font-bold">
                        <MapPin className="w-3.5 h-3.5 text-luxury-gold flex-shrink-0" />
                        <span>{selectedProject.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-sans text-[11px] uppercase tracking-wider text-neutral-800 font-bold">Concept Blueprint</h4>
                    <p className="font-sans text-neutral-600 text-xs md:text-sm leading-relaxed font-light">
                      {selectedProject.description}
                    </p>
                    
                    {/* Architectural highlights list to convey professional mastery */}
                    <div className="bg-[#FAF9F6] border border-neutral-200/50 p-4 font-sans text-xs text-neutral-500 leading-relaxed space-y-1.5">
                      <div className="text-neutral-800 font-bold text-[10px] uppercase tracking-wider mb-1">Technical Highlight Specs:</div>
                      <div>• Formulated against intense coastal salinity index using bespoke structural concrete mixtures.</div>
                      <div>• Thermal insulation glazing with optimized floor alignment to capture sea breeze currents.</div>
                      <div>• High-concept acoustic barriers and premium timber material compositions.</div>
                    </div>

                    {/* Image thumbnails slider inside modal (Only for non-video projects) */}
                    {!selectedProject.isVideo && (
                      <>
                        <div className="pt-2 text-[10px] uppercase tracking-wider text-neutral-400 block mb-1">
                          SELECT WORKSPACE VIEW:
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {selectedProject.images.map((img, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActiveImageIndex(idx)}
                              className={`w-14 h-10 overflow-hidden border transition-all duration-300 focus:outline-none ${
                                activeImageIndex === idx 
                                  ? "border-luxury-gold scale-105" 
                                  : "border-neutral-200 opacity-60 hover:opacity-100"
                              }`}
                            >
                              <img 
                                src={img} 
                                alt={`Thumb ${idx + 1}`} 
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover" 
                              />
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Booking contact CTA mapping directly to booking section */}
                <div className="pt-8 border-t border-neutral-100 mt-8">
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      const el = document.getElementById("contact");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="w-full flex justify-between items-center bg-neutral-900 text-white hover:bg-luxury-gold hover:text-white transition-all duration-300 cursor-pointer rounded-none font-sans font-bold text-[11px] uppercase tracking-widest p-4 leading-none focus:outline-none shadow-sm"
                    id="modal-inquire-btn"
                  >
                    <span>RESERVE CONSULTATION FOR WORKPLACE</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </button>
                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
