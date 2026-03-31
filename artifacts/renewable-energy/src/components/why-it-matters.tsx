import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse, Zap, Globe2 } from "lucide-react";

export default function WhyItMatters() {
  const reasons = [
    {
      title: "Climate Stabilization",
      desc: "Drastically cuts greenhouse gas emissions, attacking the root cause of global warming and extreme weather events.",
      icon: Globe2,
      align: "left"
    },
    {
      title: "Public Health",
      desc: "Eliminates toxic air and water pollution from fossil fuels, preventing millions of premature deaths globally.",
      icon: HeartPulse,
      align: "right"
    },
    {
      title: "Energy Independence",
      desc: "Frees nations from volatile global fossil fuel markets by harnessing local, inexhaustible resources.",
      icon: ShieldCheck,
      align: "left"
    },
    {
      title: "Economic Growth",
      desc: "Creates millions of sustainable jobs while steadily driving down the long-term cost of energy for everyone.",
      icon: Zap,
      align: "right"
    }
  ];

  return (
    <section className="py-32">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Why It <span className="text-primary">Matters</span></h2>
          <p className="text-white/60 text-lg">Beyond simply keeping the lights on, the transition to renewables is a matter of survival, health, and profound economic opportunity.</p>
        </div>

        <div className="space-y-24">
          {reasons.map((reason, idx) => {
            const isLeft = reason.align === "left";
            const Icon = reason.icon;
            
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`flex flex-col md:flex-row items-center gap-12 ${isLeft ? "" : "md:flex-row-reverse"}`}
              >
                <div className="w-full md:w-1/2 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                    <div className="glass-panel w-48 h-48 rounded-full flex items-center justify-center relative z-10">
                      <Icon className="w-20 h-20 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className={`w-full md:w-1/2 ${isLeft ? "md:text-left text-center" : "md:text-right text-center"}`}>
                  <h3 className="text-3xl font-bold mb-4">{reason.title}</h3>
                  <p className="text-white/70 text-lg leading-relaxed">{reason.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
