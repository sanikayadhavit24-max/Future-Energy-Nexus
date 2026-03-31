import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, RefreshCcw } from "lucide-react";

const schema = z.object({
  energy: z.number().min(0, "Must be 0 or more"),
  miles: z.number().min(0, "Must be 0 or more"),
  flights: z.number().min(0, "Must be 0 or more"),
  diet: z.enum(["meat-heavy", "mixed", "plant-based"])
});

type FormData = z.infer<typeof schema>;

export default function Calculator() {
  const [result, setResult] = useState<number | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      energy: 500,
      miles: 200,
      flights: 1,
      diet: "mixed"
    }
  });

  const onSubmit = (data: FormData) => {
    // Highly simplified estimation formula (tonnes per year)
    let total = 0;
    total += (data.energy * 12 * 0.85) / 2204; // Energy
    total += (data.miles * 52 * 0.89) / 2204; // Car
    total += (data.flights * 1.5); // Flights
    
    if (data.diet === "meat-heavy") total += 3.3;
    if (data.diet === "mixed") total += 2.5;
    if (data.diet === "plant-based") total += 1.5;

    setResult(Number(total.toFixed(1)));
  };

  const globalAvg = 4.7; // Tonnes per year
  const isAboveAvg = result ? result > globalAvg : false;

  return (
    <section id="calculator" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-bottom-right -z-10" />
      
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Calculate Your <span className="text-primary">Impact</span></h2>
          <p className="text-white/60">Understanding your baseline is the first step toward a net-zero lifestyle.</p>
        </div>

        <div className="glass-panel p-8 md:p-12 relative">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, x: -50 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Monthly Home Energy (kWh)</label>
                    <input 
                      type="number" 
                      {...register("energy", { valueAsNumber: true })}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    {errors.energy && <p className="text-red-400 text-xs">{errors.energy.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Weekly Car Travel (miles)</label>
                    <input 
                      type="number" 
                      {...register("miles", { valueAsNumber: true })}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    {errors.miles && <p className="text-red-400 text-xs">{errors.miles.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Flights Per Year</label>
                    <input 
                      type="number" 
                      {...register("flights", { valueAsNumber: true })}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    />
                    {errors.flights && <p className="text-red-400 text-xs">{errors.flights.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Dietary Habit</label>
                    <select 
                      {...register("diet")}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none"
                    >
                      <option value="meat-heavy">Meat Heavy</option>
                      <option value="mixed">Mixed</option>
                      <option value="plant-based">Plant Based</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-center pt-6">
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 transition-transform duration-300 w-full md:w-auto shadow-[0_0_20px_rgba(0,212,200,0.3)]"
                  >
                    Calculate Footprint
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="result"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-center py-8"
              >
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Your Estimated Footprint</h3>
                  <div className="flex items-end justify-center gap-2 mb-2">
                    <span className={`text-7xl font-black ${isAboveAvg ? "text-amber-500" : "text-primary"}`}>
                      {result}
                    </span>
                    <span className="text-xl text-white/60 mb-2">Tonnes CO₂/yr</span>
                  </div>
                  <p className="text-white/60">Global average is {globalAvg} tonnes/yr</p>
                </div>

                <div className="w-full bg-white/5 rounded-full h-4 mb-10 overflow-hidden relative">
                  <div className="absolute top-0 bottom-0 left-[50%] w-px bg-white/40 z-10" />
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((result / (globalAvg * 2)) * 100, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${isAboveAvg ? "bg-amber-500" : "bg-primary"}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <Leaf className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-bold text-sm">Switch to Renewables</h4>
                    <p className="text-xs text-white/50 mt-1">Opt for a green energy provider.</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <Leaf className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-bold text-sm">Reduce Meat</h4>
                    <p className="text-xs text-white/50 mt-1">Eat plant-based 2 days a week.</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl">
                    <Leaf className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-bold text-sm">Drive Less</h4>
                    <p className="text-xs text-white/50 mt-1">Use public transit or carpool.</p>
                  </div>
                </div>

                <button 
                  onClick={() => { reset(); setResult(null); }}
                  className="px-6 py-2 border border-white/20 rounded-full text-white/80 hover:bg-white/10 hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <RefreshCcw className="w-4 h-4" />
                  Recalculate
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
