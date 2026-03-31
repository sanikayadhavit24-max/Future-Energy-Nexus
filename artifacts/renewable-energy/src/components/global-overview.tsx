import { motion } from "framer-motion";
import { Globe } from "lucide-react";

export default function GlobalOverview() {
  const regions = [
    { name: "Europe", percentage: 43, color: "bg-emerald-500", text: "text-emerald-700", lightBg: "bg-emerald-50", flag: "🇪🇺" },
    { name: "Asia-Pacific", percentage: 39, color: "bg-primary", text: "text-primary", lightBg: "bg-green-50", flag: "🌏" },
    { name: "Americas", percentage: 31, color: "bg-blue-500", text: "text-blue-700", lightBg: "bg-blue-50", flag: "🌎" },
    { name: "Middle East & Africa", percentage: 28, color: "bg-amber-500", text: "text-amber-700", lightBg: "bg-amber-50", flag: "🌍" },
  ];

  return (
    <section id="global" className="py-32 relative bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div
            className="w-full md:w-1/3"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-100 text-primary mb-6">
              <Globe className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Global <span className="text-gradient">Progress</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              The world is racing toward a sustainable future. Different regions leverage their unique geographical advantages to rewrite the rules of power generation.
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
                className="bg-white rounded-2xl border border-green-100 shadow-md p-8 group hover:-translate-y-2 transition-transform duration-300 overflow-hidden relative"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 ${region.lightBg} rounded-bl-full opacity-60`} />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">{region.flag}</span>
                    <h3 className="text-lg font-bold text-gray-900">{region.name}</h3>
                  </div>
                  <div className="flex items-end gap-1 mb-1">
                    <span className={`text-5xl font-black ${region.text}`}>{region.percentage}</span>
                    <span className={`text-xl font-medium mb-1 ${region.text}`}>%</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">Renewable Energy Share</p>
                  <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${region.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 + idx * 0.1, ease: "easeOut" }}
                      className={`h-full ${region.color} rounded-full`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
