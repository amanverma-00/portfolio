"use client";

import { motion } from "framer-motion";
import MeteorAnimation from "./MeteorAnimation";

export default function Hero() {
  const handleResumeDownload = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = '/Aman_Verma_Resume.pdf';
    link.download = 'Aman_Verma_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-32">
      {/* Meteor animation */}
      <MeteorAnimation />
      
      {/* Animated background gradient - darker */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 via-background to-blue-950/40" />
      
      {/* Animated orbs - darker */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hi I'm text - small */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm md:text-base text-foreground/60 mb-2"
          >
            Hi I'm
          </motion.p>

          {/* Name - Large */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
              Aman Verma
            </span>
          </motion.h1>

          {/* Cool horizontal line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 w-48 mx-auto mb-6 bg-gradient-to-r from-purple-500 via-purple-400 to-blue-500 rounded-full"
          />

          {/* Building future stack - same color as line */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl md:text-3xl font-semibold mb-4 bg-gradient-to-r from-purple-500 via-purple-400 to-blue-500 bg-clip-text text-transparent"
          >
            Building the future stack one at a time
          </motion.p>

          {/* Full Stack Developer | Student */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-foreground/80 font-medium mb-4"
          >
            Full Stack Developer | Student
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base text-foreground/70 max-w-2xl mx-auto mb-4"
          >
            I craft full-stack applications, integrate AI solutions, and solve real-world problems.
          </motion.p>

          {/* Available for Freelance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 font-semibold text-sm">Available for Freelance</span>
              </div>
              <div className="w-px h-4 bg-foreground/20" />
              <a 
                href="mailto:vermaaman1072@gmail.com"
                className="text-foreground/80 hover:text-purple-400 transition-colors text-sm font-medium"
              >
                vermaaman1072@gmail.com
              </a>
            </div>
            <p className="text-xs text-foreground/50 mt-3">
              I'm currently available for freelance work and exciting collaboration opportunities
            </p>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {/* Contact Me Button */}
            <a
              href="#contact"
              className="group relative inline-block px-8 py-4 font-medium text-white rounded-full overflow-hidden transition-all hover:scale-105"
            >
              {/* Animated border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 animate-spin-slow" 
                   style={{ animation: 'spin 3s linear infinite' }} />
              <div className="absolute inset-[2px] rounded-full bg-background" />
              <span className="relative z-10 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-semibold">
                Contact Me
              </span>
            </a>

            {/* Resume Button */}
            <button
              onClick={handleResumeDownload}
              className="group relative inline-block px-8 py-4 font-medium text-white rounded-full overflow-hidden transition-all hover:scale-105 cursor-pointer"
            >
              {/* Animated border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 animate-spin-slow"
                   style={{ animation: 'spin 3s linear infinite' }} />
              <div className="absolute inset-[2px] rounded-full bg-background" />
              <span className="relative z-10 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold">
                Resume
              </span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}