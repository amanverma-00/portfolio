"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

// Technology icon mapping
const techIcons: Record<string, string> = {
  "React": "https://cdn.simpleicons.org/react/61DAFB",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs/339933",
  "MongoDB": "https://cdn.simpleicons.org/mongodb/47A248",
  "Express": "https://cdn.simpleicons.org/express/ffffff",
  "Redis": "https://cdn.simpleicons.org/redis/DC382D",
  "Cloudinary": "https://cdn.simpleicons.org/cloudinary/3448C5",
  "TypeScript": "https://cdn.simpleicons.org/typescript/3178C6",
  "Monaco Editor": "https://cdn.simpleicons.org/visualstudiocode/007ACC",
  "Redux": "https://cdn.simpleicons.org/redux/764ABC",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
  "Groq AI": "https://cdn.simpleicons.org/openai/412991",
};

const projects = [
  {
    title: "Travel Booking Platform",
    description: "A full-stack Airbnb-inspired travel booking platform called 'Wanderlust' with OTP-based authentication, property listings, booking management, and host dashboard. Features multi-language support (8 languages), role-based access control, and advanced analytics for hosts with AI-powered pricing optimization.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=800&fit=crop",
    tags: ["React", "Node.js", "MongoDB", "Express", "Redis", "Cloudinary"],
    github: "https://github.com/amanverma-00/travel-booking",
    demo: "https://github.com/amanverma-00/travel-booking",
  },
  {
    title: "Code Editor",
    description: "A production-ready online coding platform called 'CodeOps' with Judge0 integration for code execution, AI-powered chat assistant using Groq, and comprehensive problem-solving features. Includes admin panel for problem management, user authentication with JWT and Redis, and real-time code compilation in C++, Java, and JavaScript.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=800&fit=crop",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Redux", "Monaco Editor"],
    github: "https://github.com/amanverma-00/codeeditor",
    demo: "https://codeeditor-seven-delta.vercel.app",
  },
  {
    title: "DSA MITRA",
    description: "An AI-powered Data Structures & Algorithms learning assistant with intelligent chatbot that provides comprehensive DSA education. Features include progress tracking, chat session management, learning analytics, and an intelligent fallback system that works offline with pre-programmed educational content covering all major DSA topics.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS", "Groq AI"],
    github: "https://github.com/amanverma-00/DSA-MITRA",
    demo: "https://github.com/amanverma-00/DSA-MITRA",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white to-pink-300 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
            A showcase of my recent work and creative experiments
          </p>
        </motion.div>

        {/* Reduced width wrapper */}
        <div className="max-w-6xl mx-auto">
          <ScrollStack
            itemDistance={150}
            itemScale={0.05}
            itemStackDistance={40}
            stackPosition="20%"
            scaleEndPosition="10%"
            baseScale={0.9}
            useWindowScroll={true}
          >
            {projects.map((project, index) => (
              <ScrollStackItem key={index}>
                <div className="grid md:grid-cols-2 gap-8 h-full">
                  {/* Left Side: Content */}
                  <div className="flex flex-col justify-between">
                    {/* Top Section */}
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-4">{project.title}</h3>
                      <div className="w-full h-px bg-gradient-to-r from-primary/50 to-transparent mb-6" />
                      
                      <p className="text-foreground/70 text-lg mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technology Tags with Icons */}
                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="flex items-center gap-2 px-3 py-1.5 text-xs bg-primary/10 text-primary border border-primary/20 rounded-full hover:bg-primary/20 transition-colors group"
                          >
                            {techIcons[tag] && (
                              <img 
                                src={techIcons[tag]} 
                                alt={tag}
                                className="w-3.5 h-3.5 object-contain group-hover:scale-110 transition-transform"
                              />
                            )}
                            <span className="font-medium">{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Buttons */}
                    <div className="flex gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-all hover:scale-105 font-semibold"
                      >
                        <Github className="w-5 h-5" />
                        <span>Code</span>
                      </a>
                      <a
                        href={project.demo}
                        className="flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all hover:scale-105 font-semibold"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Live Site</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Side: Project Image with Pop-out Effect */}
                  <div className="relative group perspective-1000">
                    <div className="relative h-full min-h-[300px] md:min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-125 group-hover:brightness-110"
                      />
                      {/* Subtle overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Enhanced glow effect */}
                      <div className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-pink-500/30 to-blue-500/30 blur-2xl" />
                      </div>
                    </div>
                    
                    {/* Shadow enhancement on hover */}
                    <div className="absolute inset-0 rounded-2xl shadow-[0_0_80px_rgba(168,85,247,0)] group-hover:shadow-[0_0_80px_rgba(168,85,247,0.4)] transition-all duration-700 pointer-events-none" />
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}