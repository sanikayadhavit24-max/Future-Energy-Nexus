import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Leaf } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => scrollToSection("hero")}
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-primary/20 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Leaf className="w-5 h-5" />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight">Eco<span className="text-primary">Future</span></span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Energy", id: "energy-types" },
            { label: "Impact", id: "impact" },
            { label: "Global", id: "global" },
            { label: "Calculator", id: "calculator" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-white/70 hover:text-primary transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection("calculator")}
            className="px-5 py-2 rounded-full bg-white/10 hover:bg-primary hover:text-primary-foreground border border-white/20 transition-all duration-300 font-medium text-sm"
          >
            Take Action
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
