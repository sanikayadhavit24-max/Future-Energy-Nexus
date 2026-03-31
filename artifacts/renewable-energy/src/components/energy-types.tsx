import { motion, AnimatePresence } from "framer-motion";
import { Sun, Wind, Droplets, Flame, Trees, ChevronDown } from "lucide-react";
import { useState } from "react";

const energyTypes = [
  {
    id: "solar",
    name: "Solar Power",
    icon: Sun,
    iconColor: "text-amber-500",
    iconBg: "bg-amber-50",
    ringColor: "ring-amber-400",
    shadowColor: "shadow-amber-100",
    borderActive: "border-amber-300",
    dotColor: "bg-amber-400",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80&auto=format&fit=crop",
    facts: [
      "The sun delivers more energy to Earth in 1 hour than humanity uses in a full year.",
      "Solar costs have dropped over 90% in the last decade.",
      "A single rooftop solar panel offsets ~1 tonne of CO₂ per year.",
    ],
    stat: "3.9 TW",
    statLabel: "global capacity",
  },
  {
    id: "wind",
    name: "Wind Energy",
    icon: Wind,
    iconColor: "text-sky-500",
    iconBg: "bg-sky-50",
    ringColor: "ring-sky-400",
    shadowColor: "shadow-sky-100",
    borderActive: "border-sky-300",
    dotColor: "bg-sky-400",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80&auto=format&fit=crop",
    facts: [
      "A single offshore turbine can power over 1,500 homes for a year.",
      "Wind is now the cheapest source of new electricity in many countries.",
      "The blades of modern turbines sweep an area larger than a football pitch.",
    ],
    stat: "2.1 TW",
    statLabel: "installed globally",
  },
  {
    id: "hydro",
    name: "Hydropower",
    icon: Droplets,
    iconColor: "text-cyan-600",
    iconBg: "bg-cyan-50",
    ringColor: "ring-cyan-400",
    shadowColor: "shadow-cyan-100",
    borderActive: "border-cyan-300",
    dotColor: "bg-cyan-400",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=80&auto=format&fit=crop",
    facts: [
      "Hydropower generates over 60% of all renewable electricity worldwide.",
      "It provides reliable baseload power unlike intermittent sources.",
      "Run-of-river systems have minimal environmental footprint.",
    ],
    stat: "4.3 TW",
    statLabel: "total capacity",
  },
  {
    id: "biomass",
    name: "Biomass",
    icon: Trees,
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
    ringColor: "ring-green-400",
    shadowColor: "shadow-green-100",
    borderActive: "border-green-300",
    dotColor: "bg-green-500",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80&auto=format&fit=crop",
    facts: [
      "Biomass converts organic waste — crop residues, wood chips, food scraps — into clean energy.",
      "It can provide dispatchable power, filling gaps when sun and wind are unavailable.",
      "Advanced biofuels are key to decarbonizing aviation and shipping.",
    ],
    stat: "620 GW",
    statLabel: "electricity capacity",
  },
  {
    id: "geothermal",
    name: "Geothermal",
    icon: Flame,
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
    ringColor: "ring-orange-400",
    shadowColor: "shadow-orange-100",
    borderActive: "border-orange-300",
    dotColor: "bg-orange-400",
    image: "https://images.unsplash.com/photo-1569340086937-7ef00a6ccd38?w=600&q=80&auto=format&fit=crop",
    facts: [
      "Geothermal plants run 24/7 regardless of weather, with 90%+ capacity factors.",
      "The Earth's core is as hot as the surface of the sun — a limitless heat reservoir.",
      "Iceland gets over 66% of its primary energy from geothermal sources.",
    ],
    stat: "15.9 GW",
    statLabel: "operational capacity",
  },
];

export default function EnergyTypes() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80 } },
  };

  return (
    <section id="energy-types" className="py-32 bg-white relative overflow-hidden">
      {/* Soft green ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-green-100/60 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-100/50 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.p
            className="text-primary font-semibold uppercase tracking-widest text-sm mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Nature's Power Sources
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The Elements of <span className="text-gradient">Power</span>
          </motion.h2>
          <motion.p
            className="text-gray-500 max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Harnessing nature's infinite forces to fuel civilization without destroying our home.
          </motion.p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {energyTypes.map((type) => {
            const Icon = type.icon;
            const isActive = activeCard === type.id;

            return (
              <motion.div
                key={type.id}
                variants={itemVariants}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer border-2 bg-white transition-all duration-500 ${
                  isActive
                    ? `ring-2 ${type.ringColor} ${type.borderActive} scale-[1.03] shadow-xl ${type.shadowColor}`
                    : "border-gray-100 hover:scale-[1.02] hover:border-gray-200 hover:shadow-lg"
                }`}
                onClick={() => setActiveCard(isActive ? null : type.id)}
                data-testid={`card-energy-${type.id}`}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={type.image}
                    alt={`${type.name} renewable energy`}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isActive ? "scale-110" : "group-hover:scale-105"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                  {/* Stat badge */}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-white/50 rounded-lg px-2.5 py-1 text-center shadow-sm">
                    <div className={`text-sm font-bold ${type.iconColor}`}>{type.stat}</div>
                    <div className="text-gray-500 text-[10px] uppercase tracking-wide">{type.statLabel}</div>
                  </div>

                  {/* Icon circle */}
                  <div className={`absolute bottom-3 left-3 w-10 h-10 rounded-full ${type.iconBg} border-2 border-white/70 flex items-center justify-center shadow-md`}>
                    <Icon className={`w-5 h-5 ${type.iconColor}`} />
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5 bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{type.name}</h3>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden space-y-2 mt-3 border-t border-green-100 pt-3"
                      >
                        {type.facts.map((fact, i) => (
                          <li key={i} className="flex gap-2 text-sm text-gray-600 leading-relaxed">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${type.dotColor}`} />
                            {fact}
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          className="text-center text-gray-400 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Click any card to learn more
        </motion.p>
      </div>
    </section>
  );
}
