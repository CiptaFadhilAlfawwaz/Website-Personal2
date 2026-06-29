import { Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { cvData } from "@/data/cv";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card text-card-foreground border-t py-12 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-primary mb-2">
              Masyitah<span className="text-secondary">.</span>
            </h3>
            <p className="text-muted-foreground max-w-xs text-sm">
              Menciptakan ruang yang menginspirasi melalui desain interior yang fungsional dan estetis.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <a href={`mailto:${cvData.personalInfo.email}`} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <Mail size={18} />
            </a>
            <a href={cvData.personalInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© {currentYear} {cvData.personalInfo.name}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
