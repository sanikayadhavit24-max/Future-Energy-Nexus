import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const nodeRef = useRef<HTMLHeadingElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration,
        onUpdate(value) { setDisplayValue(Number(value.toFixed(1))); },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, isInView]);

  return (
    <h3 ref={nodeRef} className="text-5xl md:text-6xl lg:text-7xl font-black mb-2 text-gray-900">
      {displayValue}{suffix}
    </h3>
  );
}

export default function ImpactCounter() {
  const stats = [
    { label: "Tonnes CO₂ Reduced", value: 4.2, suffix: "B+", color: "text-emerald-600", icon: "🌿" },
    { label: "TWh Energy Generated", value: 9500, suffix: "", color: "text-primary", icon: "⚡" },
    { label: "Trees Saved Equivalent", value: 18, suffix: "B+", color: "text-teal-600", icon: "🌳" },
  ];

  return (
    <section id="impact" className="py-24 relative overflow-hidden section-green">
      <div className="absolute inset-0 leaf-bg pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-300 via-emerald-400 to-teal-400" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Real-World <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-gray-500 text-lg">Numbers that show the world is changing, one watt at a time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white rounded-2xl p-10 shadow-md border border-green-100 group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className={`mb-2 ${stat.color}`}>
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-gray-500 font-medium uppercase tracking-wider text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
