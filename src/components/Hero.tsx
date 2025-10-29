import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Linkedin, Mail, Phone } from "lucide-react";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 md:pt-40">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[hsl(var(--card))]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[hsl(var(--primary))] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-[hsl(var(--gradient-end))] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "2s" }}></div>
          <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-[hsl(var(--accent))] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: "4s" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-6 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
          {/* Profile Image */}
          <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-2xl glow-effect shrink-0">
            <img 
              src={profileImage} 
              alt="Avinash Reddy - Senior QA Analyst" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Name and Title */}
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
              <span className="gradient-text">Avinash Reddy</span>
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground font-light">
              Agile Software Test Engineer / Test Lead
            </p>
          </div>
        </div>

        <div className="text-center mb-4">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            Welcome to my portfolio
          </span>
        </div>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          9+ years of experience in Manual Testing, API Testing, DB Testing, Mobile Testing, Gen AI, and GraphQL Testing. 
          Leading QA teams to deliver quality software solutions.
        </p>

        {/* Contact Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect"
            onClick={() => scrollToSection("contact")}
          >
            <Mail className="mr-2 h-5 w-5" />
            Get In Touch
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-primary/30 hover:bg-primary/10"
            onClick={() => scrollToSection("projects")}
          >
            View My Work
          </Button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 mb-12">
          <a 
            href="mailto:avinashreddy.potu@gmail.com" 
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a 
            href="tel:+918074621383" 
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Phone"
          >
            <Phone className="h-6 w-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/avinash-reddy-171284248" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 glow-effect"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-7 w-7" />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button 
          onClick={() => scrollToSection("about")}
          className="animate-bounce text-primary"
          aria-label="Scroll down"
        >
          <ArrowDown className="h-8 w-8 mx-auto" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
