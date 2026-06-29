"use client";

import { motion } from "framer-motion";
import { cvData } from "@/data/cv";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export function Contact() {

  return (
    <section id="contact" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
          >
            Hubungi <span className="text-primary">Saya</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full"
          ></motion.div>
          <p className="text-muted-foreground mt-6 max-w-2xl">
            Tertarik bekerja sama atau memiliki pertanyaan? Silakan gunakan informasi kontak di bawah ini untuk menghubungi saya.
          </p>
        </div>

        <div className="flex justify-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-3xl"
          >
            <div className="bg-card text-card-foreground rounded-[2rem] p-10 shadow-[0_30px_60px_rgba(15,23,42,0.06)] dark:shadow-[0_30px_60px_rgba(0,0,0,0.22)] border border-border">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Informasi Kontak</h3>
              
              <div className="grid gap-5">
                {[
                  {
                    label: "Email",
                    value: cvData.personalInfo.email,
                    href: `mailto:${cvData.personalInfo.email}`,
                    icon: <Mail size={20} />,
                    iconBg: "bg-primary/10 text-primary",
                  },
                  {
                    label: "Telepon",
                    value: cvData.personalInfo.phone,
                    href: `tel:${cvData.personalInfo.phone}`,
                    icon: <Phone size={20} />,
                    iconBg: "bg-secondary/10 text-secondary",
                  },
                  {
                    label: "LinkedIn",
                    value: cvData.personalInfo.linkedin,
                    href: cvData.personalInfo.linkedinUrl,
                    icon: <FaLinkedin size={20} />,
                    iconBg: "bg-accent/10 text-accent",
                  },
                  {
                    label: "Alamat",
                    value: cvData.personalInfo.address,
                    href: null,
                    icon: <MapPin size={20} />,
                    iconBg: "bg-muted text-muted-foreground",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 rounded-3xl bg-background/80 p-5 shadow-sm shadow-slate-900/5 dark:shadow-black/20 border border-border/80">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center ${item.iconBg}`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} target={item.label === "LinkedIn" ? "_blank" : undefined} rel={item.label === "LinkedIn" ? "noreferrer" : undefined} className="text-foreground font-semibold hover:text-primary transition-colors break-all">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-foreground font-semibold">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
