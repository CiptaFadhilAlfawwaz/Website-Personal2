"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cvData } from "@/data/cv";
import { ArrowDown, Mail } from "lucide-react";
export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary font-medium text-sm border border-primary/20"
          >
            Selamat Datang di Portfolio Saya
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Halo, Saya <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
              {cvData.personalInfo.name}
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-muted-foreground font-medium mb-8">
            {cvData.personalInfo.role}
          </h2>
          
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto md:mx-0 mb-10 leading-relaxed">
            {cvData.personalInfo.about}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <a
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-border bg-background px-4 py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <Mail size={18} />
              Hubungi Saya
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 relative w-full max-w-md mx-auto"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay"></div>
            <img
              src="/masyitah.jpg"
              alt={cvData.personalInfo.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          
          {/* Floating cards */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-xl shadow-slate-900/10 dark:shadow-black/30 border border-border flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
              3D
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">3D Modeling</p>
              <p className="text-xs text-muted-foreground">SketchUp & Enscape</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
      >
        <a href="#about" className="flex flex-col items-center gap-2 hover:text-primary transition-colors">
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <ArrowDown size={20} />
        </a>
      </motion.div>
    </section>
  );
}
