"use client";

import { motion } from "framer-motion";
import { cvData } from "@/data/cv";
import { GraduationCap, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Education() {
  return (
    <section id="education" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Riwayat <span className="text-primary">Pendidikan</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {cvData.education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="h-full border border-border/70 shadow-xl shadow-slate-900/5 hover:shadow-2xl dark:shadow-black/20 transition-all duration-300 bg-gradient-to-br from-card to-muted/40 overflow-hidden relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <GraduationCap size={28} />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-sm font-bold rounded-full">
                      {edu.year}
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        {edu.institution}
                      </h3>
                      <p className="text-lg font-semibold text-primary">
                        {edu.degree}
                      </p>
                    </div>
                    
                    <div className="flex items-center text-muted-foreground pt-4 border-t border-border/70">
                      <MapPin size={16} className="mr-2" />
                      <span className="text-sm">{edu.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
