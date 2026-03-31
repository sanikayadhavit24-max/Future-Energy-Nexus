import { motion } from "framer-motion";
import { AlertTriangle, Lightbulb } from "lucide-react";

export default function ChallengesSolutions() {
  const challenges = [
    { title: "Intermittent Generation", desc: "Sun doesn't always shine, wind doesn't always blow." },
    { title: "Grid Infrastructure", desc: "Aging power grids cannot handle decentralized inputs." },
    { title: "High Upfront Costs", desc: "Building massive solar or wind farms requires huge capital." },
    { title: "Energy Storage", desc: "Storing excess power for later use remains inefficient." },
  ];

  const solutions = [
    { title: "Smart Grid AI", desc: "Machine learning routing power dynamically to match demand." },
    { title: "Solid-State Batteries", desc: "Next-gen storage offering higher capacity and safety." },
    { title: "Green Financing", desc: "Global subsidies and funds accelerating infrastructure build." },
    { title: "Offshore Expansion", desc: "Tapping into consistent ocean winds and tidal forces." },
  ];

  return (
    <section className="py-32 relative section-green">
      <div className="absolute inset-0 leaf-bg pointer-events-none opacity-60" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            The Road <span className="text-gradient">Ahead</span>
          </h2>
          <p className="text-gray-500 mt-4 text-lg">Bridging the gap between our current reality and a sustainable future.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 relative">
          {/* Vertical divider */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-green-200 -translate-x-1/2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-primary/30 border-2 border-primary/50" />
          </div>

          {/* Challenges */}
          <div className="w-full lg:w-1/2 space-y-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-2xl font-bold text-amber-700">Challenges</h3>
            </div>
            {challenges.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-amber-50 border border-amber-200"
              >
                <h4 className="font-bold text-amber-900 mb-2">{item.title}</h4>
                <p className="text-amber-700/80 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Solutions */}
          <div className="w-full lg:w-1/2 space-y-5">
            <div className="flex items-center gap-3 mb-8 lg:justify-end">
              <h3 className="text-2xl font-bold text-primary">Solutions</h3>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-primary" />
              </div>
            </div>
            {solutions.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-green-50 border border-green-200 lg:text-right"
              >
                <h4 className="font-bold text-green-900 mb-2">{item.title}</h4>
                <p className="text-green-800/70 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
