import { motion } from "framer-motion";
import { Cpu, Atom, Route, Building2 } from "lucide-react";

export default function FutureInnovations() {
  const innovations = [
    {
      title: "AI-Optimized Grids",
      icon: Cpu,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      glow: "group-hover:shadow-emerald-100",
      desc: "Self-healing networks that use machine learning to predict demand spikes and reroute power instantly.",
    },
    {
      title: "Fusion Energy",
      icon: Atom,
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      glow: "group-hover:shadow-blue-100",
      desc: "Replicating the power of the stars to provide limitless, clean energy without long-lived radioactive waste.",
    },
    {
      title: "Solar Infrastructure",
      icon: Route,
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      glow: "group-hover:shadow-amber-100",
      desc: "Photovoltaic surfaces replacing traditional asphalt, turning millions of miles of roads into power plants.",
    },
    {
      title: "Autonomic Cities",
      icon: Building2,
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-200",
      glow: "group-hover:shadow-teal-100",
      desc: "Interconnected urban ecosystems that manage their own carbon footprint and achieve net-zero emissions.",
    },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Glimpse the <span className="text-gradient">Future</span>
          </h2>
          <p className="text-gray-500 text-lg">Breakthroughs that will redefine how humanity powers itself.</p>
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
                className={`group bg-white rounded-2xl border ${item.border} p-8 shadow-md hover:-translate-y-4 hover:shadow-xl ${item.glow} transition-all duration-500 cursor-default`}
              >
                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-6`}>
                  <Icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
