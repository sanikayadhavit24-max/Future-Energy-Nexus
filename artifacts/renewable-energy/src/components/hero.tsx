import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Leaf } from "lucide-react";
import GreeneryEffect from "./greenery-effect";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      style={{ background: "linear-gradient(160deg, #f0fdf4 0%, #dcfce7 40%, #ffffff 70%, #f0fdf4 100%)" }}
    >
      {/* Falling greenery leaves */}
      <GreeneryEffect density={16} />

      {/* Soft green ambient glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-green-300/30 rounded-full blur-[110px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-200/25 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(134,239,172,0.15)_0%,rgba(255,255,255,0)_55%)]" />
      </div>

      {/* Decorative leaf SVG */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        <svg className="absolute -top-10 -left-10 w-72 h-72 opacity-15 text-green-500" viewBox="0 0 200 200" fill="none">
          <path d="M100,10 Q170,50 160,130 Q150,170 100,180 Q50,170 40,130 Q30,50 100,10Z" fill="currentColor"/>
          <path d="M100,10 Q100,100 100,180" stroke="rgba(0,100,0,0.25)" strokeWidth="1"/>
          {[20, 40, 60, 80, 100, 120, 140].map((y, i) => (
            <path key={i} d={`M100,${y} Q${i % 2 === 0 ? 130 : 70},${y + 10} ${i % 2 === 0 ? 155 : 45},${y + 5}`} stroke="rgba(0,100,0,0.15)" strokeWidth="0.7" fill="none"/>
          ))}
        </svg>
        <svg className="absolute -bottom-12 -right-12 w-80 h-80 opacity-10 text-emerald-400 rotate-180" viewBox="0 0 200 200" fill="none">
          <path d="M100,10 Q170,50 160,130 Q150,170 100,180 Q50,170 40,130 Q30,50 100,10Z" fill="currentColor"/>
        </svg>

        {/* Floating info badges */}
        <motion.div
          className="absolute top-32 left-12 flex items-center gap-2 bg-white/80 border border-green-200 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf className="w-3.5 h-3.5 text-green-500" />
          <span className="text-green-700 text-xs font-semibold">Net Zero 2050</span>
        </motion.div>

        <motion.div
          className="absolute top-48 right-16 flex items-center gap-2 bg-white/80 border border-green-200 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <span className="text-emerald-700 text-xs font-semibold">196 Countries Committed</span>
        </motion.div>

        <motion.div
          className="absolute bottom-36 left-20 flex items-center gap-2 bg-white/80 border border-green-200 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <span className="text-teal-700 text-xs font-semibold">30% Renewables in 2023</span>
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 backdrop-blur-md mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-green-800">The future is renewable</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tighter text-gray-900"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Powering Tomorrow,<br />
          <span className="text-gradient">Sustainably</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Discover how clean energy technologies are reshaping our world, reducing carbon footprints, and creating a living, breathing planet for future generations.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button
            onClick={() => scrollToSection("energy-types")}
            className="px-8 py-4 rounded-full bg-primary text-white font-bold flex items-center gap-2 hover:scale-105 hover:shadow-lg hover:shadow-green-200 transition-all duration-300"
            data-testid="button-explore"
          >
            Explore Energy
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => scrollToSection("calculator")}
            className="px-8 py-4 rounded-full bg-white text-green-800 font-medium border border-green-200 hover:bg-green-50 hover:border-green-300 transition-all duration-300 shadow-sm"
            data-testid="button-take-action"
          >
            Take Action
          </button>
        </motion.div>

        {/* Energy source thumbnail strip */}
        <motion.div
          className="flex items-center justify-center gap-3 mt-16 flex-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          {[
            { label: "Solar", img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=80&q=60&auto=format&fit=crop" },
            { label: "Wind", img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=80&q=60&auto=format&fit=crop" },
            { label: "Hydro", img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=80&q=60&auto=format&fit=crop" },
            { label: "Biomass", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=80&q=60&auto=format&fit=crop" },
            { label: "Geothermal", img: "https://images.unsplash.com/photo-1569340086937-7ef00a6ccd38?w=80&q=60&auto=format&fit=crop" },
          ].map((e) => (
            <motion.button
              key={e.label}
              onClick={() => scrollToSection("energy-types")}
              className="group relative w-14 h-14 rounded-full overflow-hidden border-2 border-green-200 hover:border-primary transition-all duration-300 shadow-sm"
              whileHover={{ scale: 1.15 }}
              title={e.label}
            >
              <img src={e.img} alt={e.label} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-300" />
              <div className="absolute inset-0 flex items-end justify-center pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[9px] font-bold text-white bg-black/60 rounded px-1">{e.label}</span>
              </div>
            </motion.button>
          ))}
          <span className="text-gray-400 text-sm ml-2">5 clean sources</span>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-[30px] h-[50px] rounded-full border-2 border-green-300 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
}
