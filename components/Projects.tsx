import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useCursorStore } from '../store';

const projects = [
  { 
    title: "Lumina - Luxury Eco-Living", 
    category: "Full-Stack Real Estate Hub", 
    description: "A premium, sophisticated web application presenting architectural masterclasses, eco-responsible materials, passive houses, and detailed structural metrics.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop", 
    video: "https://assets.mixkit.co/videos/preview/mixkit-luxurious-villa-with-pool-and-palm-trees-40348-large.mp4",
    link: "https://lumina-one-rho.vercel.app/" 
  },
  { 
    title: "Amazon Clone - Next-Gen Commerce", 
    category: "E-Commerce & Checkout Engine", 
    description: "An advanced, fully responsive e-commerce web platform duplicating Amazon's core experience with complete cart state management, product details, multi-language support, and billing checkouts.",
    image: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?q=80&w=2070&auto=format&fit=crop", 
    video: "https://assets.mixkit.co/videos/preview/mixkit-shopping-online-with-a-credit-card-and-laptop-42173-large.mp4",
    link: "https://amazon-clone-98gr143je-we16.vercel.app/" 
  },
  { 
    title: "LuxeRetail - Sartorial Modernism", 
    category: "Luxury Commerce & Executive Analytics", 
    description: "An elite designer apparel digital atelier and merchant backend portal featuring live analytics charts, product database editors, and privileged client tiers.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop", 
    video: "https://assets.mixkit.co/videos/preview/mixkit-rack-with-hangers-with-clothes-on-them-in-a-store-41866-large.mp4",
    link: "https://luxeretail.vercel.app/" 
  },
  { 
    title: "FlixSphere - Immersive Cinema", 
    category: "Interactive Movie Streaming Engine", 
    description: "A comprehensive movie and show discovery application built with immersive dynamic backdrops, detailed cast indexes, and custom media control video players.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop", 
    video: "https://assets.mixkit.co/videos/preview/mixkit-spinning-film-reel-in-a-dark-room-41902-large.mp4",
    link: "https://flixsphere.vercel.app/" 
  }
];

const ProjectCard = ({ project, index, setCursorVariant }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered]);

  return (
    <div id={`project-card-${index}`} ref={cardRef} className="flex flex-col group relative">
      <motion.a 
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 50 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        viewport={{ once: true, margin: "-10%" }} 
        transition={{ duration: 0.8 }}
        className="relative flex aspect-square md:aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-[#0a0a0a] border border-white/5 p-6 shadow-2xl cursor-none"
        onMouseEnter={() => {
          setCursorVariant('button');
          setIsHovered(true);
        }}
        onMouseLeave={() => {
          setCursorVariant('default');
          setIsHovered(false);
        }}
      >
        <div className="relative z-10 w-full h-full rounded-xl overflow-hidden bg-black border border-white/10">
            {/* Base Image */}
            <motion.img 
              style={{ y, scale: 1.15 }} 
              src={project.image} 
              alt={project.title} 
              className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-[1.2] opacity-0 blur-sm' : 'grayscale opacity-100 blur-0'}`} 
            />

            {/* Video Player on Hover */}
            <video
              ref={videoRef}
              src={project.video}
              loop
              muted
              playsInline
              preload="auto"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 z-10 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
            />

            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-20">
               <div className="flex items-center gap-3 bg-neon text-black px-6 py-3 rounded-full font-bold text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-[0_0_20px_rgba(204,255,0,0.4)]">
                  LAUNCH WEBSITE <ArrowUpRight size={18} />
               </div>
            </div>
        </div>
      </motion.a>
      
      <div className="flex flex-col mt-8 pl-4 border-l-2 border-neon/50">
        <div>
          <h3 className="text-[1.5rem] md:text-3xl font-display font-bold text-white mb-2 group-hover:text-neon transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-500 font-mono text-xs tracking-widest uppercase mb-3">
            {project.category}
          </p>
          <p className="text-gray-400 font-sans text-sm md:text-base leading-relaxed max-w-xl">
            {project.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const { setCursorVariant } = useCursorStore();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    projects.forEach((_, i) => {
      const el = document.getElementById(`project-card-${i}`);
      if (el) {
        const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActiveIndex(i); }, { threshold: 0.5 });
        observer.observe(el);
        observers.push(observer);
      }
    });
    return () => observers.forEach(obs => obs.disconnect());
  }, []);

  return (
    <section id="projects" className="w-full relative py-24 bg-transparent z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col mb-20">
          {/* Standardized Font Size */}
          <h1 className="text-[2.5rem] md:text-[6vw] font-display font-bold leading-none text-white uppercase tracking-tighter m-0">
            SELECTED WORKS 
          </h1>
        </div>
        <div className="flex flex-col md:flex-row relative items-stretch gap-10 md:gap-20">
          <div className="hidden md:block w-5/12 relative">
            <div className="sticky top-[30vh] flex h-[1em] overflow-hidden text-[16vw] font-display font-bold leading-none text-white select-none">
              <span className="relative">0</span>
              <div className="relative h-full overflow-hidden">
                <motion.div className="flex flex-col" animate={{ y: `-${activeIndex * (100 / projects.length)}%` }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
                  {projects.map((_, i) => (<span key={i} className="h-[1em] flex items-center">{i + 1}</span>))}
                </motion.div>
              </div>
            </div>
          </div>
          <aside className="w-full md:w-7/12 flex flex-col gap-y-20">
            {projects.map((project, i) => (<ProjectCard key={i} project={project} index={i} setCursorVariant={setCursorVariant} />))}
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Projects;