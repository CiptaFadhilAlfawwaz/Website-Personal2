"use client";

import { motion } from "framer-motion";
import { cvData } from "@/data/cv";
import { MapPin, Mail, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Image from "next/image";

export function About() {
  const contactInfo = [
    { icon: <Phone className="w-5 h-5" />, label: "Telepon", value: cvData.personalInfo.phone, href: `tel:${cvData.personalInfo.phone}` },
    { icon: <Mail className="w-5 h-5" />, label: "Email", value: cvData.personalInfo.email, href: `mailto:${cvData.personalInfo.email}` },
    { icon: <MapPin className="w-5 h-5" />, label: "Lokasi", value: cvData.personalInfo.address, href: null },
    { icon: <FaLinkedin className="w-5 h-5" />, label: "LinkedIn", value: cvData.personalInfo.linkedin, href: cvData.personalInfo.linkedinUrl },
  ];

  return (
    <section id="about" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Tentang <span className="text-primary">Saya</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop"
                alt="Interior Design Portfolio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-4 border-white/20 rounded-3xl z-10 pointer-events-none"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-7/12"
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground">
              Mahasiswi S1 Desain Interior dengan Visi Kreatif
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {cvData.personalInfo.about}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              {contactInfo.map((info, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50 hover:bg-card hover:shadow-md transition-all border border-transparent hover:border-border"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} target={info.href.startsWith("http") ? "_blank" : "_self"} rel="noreferrer" className="text-foreground font-semibold hover:text-primary transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-foreground font-semibold">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
