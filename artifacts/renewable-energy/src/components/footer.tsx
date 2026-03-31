import { Leaf } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-green-900 py-12 border-t border-green-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
              <Leaf className="w-4 h-4" />
            </div>
            <span className="font-heading font-bold text-lg text-white">
              Eco<span className="text-green-300">Future</span>
            </span>
          </div>

          <div className="flex gap-6 text-sm text-green-300/80">
            <button onClick={() => scrollToSection("hero")} className="hover:text-white transition-colors">Home</button>
            <button onClick={() => scrollToSection("energy-types")} className="hover:text-white transition-colors">Energy Types</button>
            <button onClick={() => scrollToSection("calculator")} className="hover:text-white transition-colors">Calculator</button>
          </div>

          <div className="text-sm text-green-400/60">
            © {new Date().getFullYear()} EcoFuture. Designed for the planet.
          </div>
        </div>
      </div>
    </footer>
  );
}
