import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, duration = 2, suffix = "", prefix = "" }: { from: number, to: number, duration?: number, suffix?: string, prefix?: string }) {
  const nodeRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration: duration,
        onUpdate(value) {
          setDisplayValue(Number(value.toFixed(1)));
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, isInView]);

  return (
    <h3 ref={nodeRef} className="text-5xl md:text-6xl lg:text-7xl font-black mb-2 text-white">
      {prefix}{displayValue}{suffix}
    </h3>
  );
}

export default function ImpactCounter() {
  const stats = [
    { label: "Tonnes CO₂ Reduced", value: 4.2, suffix: "B+", color: "text-emerald-400" },
    { label: "TWh Energy Generated", value: 9500, suffix: "", color: "text-primary" },
    { label: "Trees Saved Equivalent", value: 18, suffix: "B+", color: "text-teal-400" }
  ];

  return (
    <section id="impact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 skew-y-3 transform origin-top-left -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="p-8"
            >
              <div className={`mb-4 drop-shadow-[0_0_15px_currentColor] ${stat.color}`}>
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-lg text-white/60 font-medium uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
