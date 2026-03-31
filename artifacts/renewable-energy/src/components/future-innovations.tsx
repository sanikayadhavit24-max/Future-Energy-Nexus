import { motion } from "framer-motion";
import { Cpu, Atom, Route, Building2 } from "lucide-react";

export default function FutureInnovations() {
  const innovations = [
    { 
      title: "AI-Optimized Grids", 
      icon: Cpu, 
      desc: "Self-healing networks that use machine learning to predict demand spikes and reroute power instantly." 
    },
    { 
      title: "Fusion Energy", 
      icon: Atom, 
      desc: "Replicating the power of the stars to provide limitless, clean energy without long-lived radioactive waste." 
    },
    { 
      title: "Solar Infrastructure", 
      icon: Route, 
      desc: "Photovoltaic surfaces replacing traditional asphalt, turning millions of miles of roads into power plants." 
    },
    { 
      title: "Autonomic Cities", 
      icon: Building2, 
      desc: "Interconnected urban ecosystems that manage their own carbon footprint and achieve net-zero emissions." 
    }
  ];

  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">Glimpse the <span className="text-primary">Future</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {innovations.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="glass-panel p-8 h-full relative z-10 group-hover:-translate-y-4 transition-transform duration-500 border-t border-white/5 bg-card/60">
                  <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-white/70 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
