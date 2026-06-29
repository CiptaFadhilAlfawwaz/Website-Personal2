"use client";

import { motion } from "framer-motion";
import { cvData } from "@/data/cv";
import { Progress } from "@/components/ui/progress";
import { ChefHat, Camera, Utensils, PenTool, Globe, Sparkles } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "chef-hat": <ChefHat className="w-8 h-8" />,
  "camera": <Camera className="w-8 h-8" />,
  "utensils": <Utensils className="w-8 h-8" />,
  "pen-tool": <PenTool className="w-8 h-8" />,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Keahlian & <span className="text-primary">Minat</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-16">
            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Technical Skills</h3>
              </div>
              
              <div className="space-y-6">
                {cvData.technicalSkills.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.value}%</span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    >
                      <Progress value={skill.value} className="h-2.5 bg-muted" />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                  <Globe size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Bahasa</h3>
              </div>
              
              <div className="space-y-6">
                {cvData.languages.map((lang, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">{lang.name} <span className="text-sm font-normal text-muted-foreground ml-2">({lang.level})</span></span>
                      <span className="text-sm text-muted-foreground">{lang.value}%</span>
                    </div>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                    >
                      <Progress value={lang.value} className="h-2.5 bg-muted" />
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-16">
            {/* Soft Skills */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-accent/10 rounded-lg text-accent">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Soft Skills</h3>
              </div>
              
              <div className="flex flex-wrap gap-4">
                {cvData.softSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-6 py-3 bg-card border border-border/80 rounded-full shadow-sm shadow-slate-900/5 text-card-foreground font-medium hover:border-primary hover:text-primary dark:shadow-black/20 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Hobbies */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Sparkles size={24} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Hobi</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {cvData.hobbies.map((hobby, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="flex flex-col items-center justify-center p-6 bg-card border border-border/80 rounded-2xl shadow-sm shadow-slate-900/5 hover:shadow-md hover:border-primary/50 dark:shadow-black/20 transition-all group"
                  >
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                      {iconMap[hobby.icon]}
                    </div>
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {hobby.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
