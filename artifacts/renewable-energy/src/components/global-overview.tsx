import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function GlobalOverview() {
  const regions = [
    { name: "Europe", percentage: 43, color: "bg-teal-400", shadow: "shadow-teal-400/50" },
    { name: "Asia-Pacific", percentage: 39, color: "bg-primary", shadow: "shadow-primary/50" },
    { name: "Americas", percentage: 31, color: "bg-blue-400", shadow: "shadow-blue-400/50" },
    { name: "Middle East & Africa", percentage: 28, color: "bg-amber-400", shadow: "shadow-amber-400/50" }
  ];

  return (
    <section id="global" className="py-32 relative z-10">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div 
            className="w-full md:w-1/3"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
              <Globe className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Global <span className="text-primary">Progress</span></h2>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              The world is racing toward a sustainable future. Different regions are leveraging their unique geographical advantages to rewrite the rules of power generation.
            </p>
          </motion.div>

          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {regions.map((region, idx) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${region.color} opacity-5 blur-[80px] group-hover:opacity-20 transition-opacity duration-500`} />
                <h3 className="text-xl font-bold mb-4">{region.name}</h3>
                <div className="flex items-end gap-2 mb-4">
                  <span className="text-5xl font-black">{region.percentage}</span>
                  <span className="text-xl text-white/50 font-medium mb-1">%</span>
                </div>
                <p className="text-sm text-white/50 mb-4">Renewable Share</p>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${region.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 + (idx * 0.1), ease: "easeOut" }}
                    className={`h-full ${region.color} shadow-[0_0_10px_rgba(0,0,0,0)] ${region.shadow} group-hover:shadow-[0_0_15px_currentColor] transition-shadow duration-300`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
