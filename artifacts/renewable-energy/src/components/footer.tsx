import { Leaf } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-lg">Eco<span className="text-primary">Future</span></span>
          </div>

          <div className="flex gap-6 text-sm text-white/50">
            <button onClick={() => scrollToSection("hero")} className="hover:text-primary transition-colors">Home</button>
            <button onClick={() => scrollToSection("energy-types")} className="hover:text-primary transition-colors">Energy Types</button>
            <button onClick={() => scrollToSection("calculator")} className="hover:text-primary transition-colors">Calculator</button>
          </div>

          <div className="text-sm text-white/30">
            © {new Date().getFullYear()} EcoFuture. Designed for the planet.
          </div>
        </div>
      </div>
    </footer>
  );
}
