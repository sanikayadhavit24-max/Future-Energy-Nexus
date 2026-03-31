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
  diet: z.enum(["meat-heavy", "mixed", "plant-based"]),
});

type FormData = z.infer<typeof schema>;

export default function Calculator() {
  const [result, setResult] = useState<number | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { energy: 500, miles: 200, flights: 1, diet: "mixed" },
  });

  const onSubmit = (data: FormData) => {
    let total = 0;
    total += (data.energy * 12 * 0.85) / 2204;
    total += (data.miles * 52 * 0.89) / 2204;
    total += data.flights * 1.5;
    if (data.diet === "meat-heavy") total += 3.3;
    if (data.diet === "mixed") total += 2.5;
    if (data.diet === "plant-based") total += 1.5;
    setResult(Number(total.toFixed(1)));
  };

  const globalAvg = 4.7;
  const isAboveAvg = result ? result > globalAvg : false;

  const inputCls = "w-full bg-white border border-green-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all";

  return (
    <section id="calculator" className="py-32 relative overflow-hidden section-green">
      <div className="absolute inset-0 leaf-bg pointer-events-none" />
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Calculate Your <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-gray-500">Understanding your baseline is the first step toward a net-zero lifestyle.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-green-100 p-8 md:p-12">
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
                    <label className="text-sm font-semibold text-gray-700">Monthly Home Energy (kWh)</label>
                    <input type="number" {...register("energy", { valueAsNumber: true })} className={inputCls} />
                    {errors.energy && <p className="text-red-500 text-xs">{errors.energy.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Weekly Car Travel (miles)</label>
                    <input type="number" {...register("miles", { valueAsNumber: true })} className={inputCls} />
                    {errors.miles && <p className="text-red-500 text-xs">{errors.miles.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Flights Per Year</label>
                    <input type="number" {...register("flights", { valueAsNumber: true })} className={inputCls} />
                    {errors.flights && <p className="text-red-500 text-xs">{errors.flights.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Dietary Habit</label>
                    <select {...register("diet")} className={inputCls + " appearance-none"}>
                      <option value="meat-heavy">Meat Heavy</option>
                      <option value="mixed">Mixed</option>
                      <option value="plant-based">Plant Based</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    className="px-10 py-4 bg-primary text-white font-bold rounded-full hover:scale-105 hover:shadow-lg hover:shadow-green-200 transition-all duration-300"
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
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">Your Estimated Footprint</h3>
                  <div className="flex items-end justify-center gap-2 mb-2">
                    <span className={`text-7xl font-black ${isAboveAvg ? "text-amber-500" : "text-primary"}`}>
                      {result}
                    </span>
                    <span className="text-xl text-gray-500 mb-2">Tonnes CO₂/yr</span>
                  </div>
                  <p className="text-gray-400">Global average is {globalAvg} tonnes/yr</p>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-4 mb-10 overflow-hidden relative">
                  <div className="absolute top-0 bottom-0 left-[50%] w-px bg-gray-400 z-10" />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((result / (globalAvg * 2)) * 100, 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${isAboveAvg ? "bg-amber-500" : "bg-primary"}`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-left">
                  {[
                    { tip: "Switch to Renewables", detail: "Opt for a green energy provider." },
                    { tip: "Reduce Meat", detail: "Eat plant-based 2 days a week." },
                    { tip: "Drive Less", detail: "Use public transit or carpool." },
                  ].map((t) => (
                    <div key={t.tip} className="bg-green-50 border border-green-100 p-4 rounded-xl">
                      <Leaf className="w-5 h-5 text-primary mb-2" />
                      <h4 className="font-bold text-sm text-gray-800">{t.tip}</h4>
                      <p className="text-xs text-gray-500 mt-1">{t.detail}</p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => { reset(); setResult(null); }}
                  className="px-6 py-2 border border-green-200 rounded-full text-gray-600 hover:bg-green-50 hover:text-primary transition-colors inline-flex items-center gap-2"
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
