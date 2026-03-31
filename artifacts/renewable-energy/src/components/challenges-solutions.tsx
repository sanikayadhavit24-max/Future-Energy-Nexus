import { motion } from "framer-motion";
import { AlertTriangle, Lightbulb } from "lucide-react";

export default function ChallengesSolutions() {
  const challenges = [
    { title: "Intermittent Generation", desc: "Sun doesn't always shine, wind doesn't always blow." },
    { title: "Grid Infrastructure", desc: "Aging power grids cannot handle decentralized inputs." },
    { title: "High Upfront Costs", desc: "Building massive solar or wind farms requires huge capital." },
    { title: "Energy Storage", desc: "Storing excess power for later use remains inefficient." }
  ];

  const solutions = [
    { title: "Smart Grid AI", desc: "Machine learning routing power dynamically to match demand." },
    { title: "Solid-State Batteries", desc: "Next-gen storage offering higher capacity and safety." },
    { title: "Green Financing", desc: "Global subsidies and funds accelerating infrastructure build." },
    { title: "Offshore Expansion", desc: "Tapping into consistent ocean winds and tidal forces." }
  ];

  return (
    <section className="py-32 relative bg-black/40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">The Road <span className="text-primary">Ahead</span></h2>
          <p className="text-white/60 mt-4">Bridging the gap between our current reality and a utopian future.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 relative">
          {/* Vertical Divider for Desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary/50 blur-[2px]" />
          </div>

          <div className="w-full lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <AlertTriangle className="w-8 h-8 text-amber-500" />
              <h3 className="text-2xl font-bold text-amber-500">Challenges</h3>
            </div>
            {challenges.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20"
              >
                <h4 className="font-bold text-amber-100 mb-2">{item.title}</h4>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="w-full lg:w-1/2 space-y-6">
            <div className="flex items-center gap-3 mb-8 lg:justify-end">
              <h3 className="text-2xl font-bold text-primary">Solutions</h3>
              <Lightbulb className="w-8 h-8 text-primary" />
            </div>
            {solutions.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-l from-primary/10 to-transparent border border-primary/20 lg:text-right"
              >
                <h4 className="font-bold text-primary-foreground/90 mb-2 text-white">{item.title}</h4>
                <p className="text-white/60 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
