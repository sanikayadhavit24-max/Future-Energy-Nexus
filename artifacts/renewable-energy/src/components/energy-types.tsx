import { motion } from "framer-motion";
import { Sun, Wind, Droplets, Flame, Trees } from "lucide-react";
import { useState } from "react";

const energyTypes = [
  {
    id: "solar",
    name: "Solar Power",
    icon: Sun,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    fact: "In one hour, enough sunlight hits the earth to power the world for a year."
  },
  {
    id: "wind",
    name: "Wind Energy",
    icon: Wind,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    fact: "A single wind turbine can power up to 1,500 homes for an entire year."
  },
  {
    id: "hydro",
    name: "Hydropower",
    icon: Droplets,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    fact: "Hydropower accounts for more than 60% of all renewable electricity generated globally."
  },
  {
    id: "geothermal",
    name: "Geothermal",
    icon: Flame,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
    fact: "The center of the Earth is as hot as the surface of the sun, providing endless clean heat."
  },
  {
    id: "biomass",
    name: "Biomass",
    icon: Trees,
    color: "text-green-500",
    bg: "bg-green-500/10",
    fact: "Organic matter can be converted to energy, turning waste into power."
  }
];

export default function EnergyTypes() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="energy-types" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">The Elements of <span className="text-primary">Power</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">Harnessing nature's infinite forces to fuel our civilization without destroying our home.</p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {energyTypes.map((type) => {
            const Icon = type.icon;
            const isActive = activeCard === type.id;
            
            return (
              <motion.div
                key={type.id}
                variants={itemVariants}
                className={`glass-panel cursor-pointer overflow-hidden transition-all duration-500 ${
                  isActive ? "ring-2 ring-primary shadow-[0_0_30px_rgba(0,212,200,0.2)] scale-105" : "hover:bg-white/5 hover:-translate-y-2"
                }`}
                onClick={() => setActiveCard(isActive ? null : type.id)}
                onMouseEnter={() => setActiveCard(type.id)}
                onMouseLeave={() => setActiveCard(null)}
              >
                <div className="p-8 flex flex-col items-center text-center h-full">
                  <div className={`w-20 h-20 rounded-full ${type.bg} flex items-center justify-center mb-6 transition-transform duration-500 ${isActive ? "scale-110" : ""}`}>
                    <Icon className={`w-10 h-10 ${type.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{type.name}</h3>
                  
                  <motion.div 
                    initial={false}
                    animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-white/70 mt-4 leading-relaxed border-t border-white/10 pt-4">
                      {type.fact}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
