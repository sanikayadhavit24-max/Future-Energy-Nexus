import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

export default function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white to-green-50 border-t border-green-100 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-green-200/30 blur-[100px] -z-10 rounded-full" />

      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900">
          Join the <span className="text-gradient">Movement</span>
        </h2>
        <p className="text-gray-500 mb-10 text-lg max-w-2xl mx-auto">
          Get weekly updates on breakthrough clean energy tech, policy shifts, and ways you can make a tangible difference.
        </p>

        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="relative"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border-2 border-green-200 rounded-full py-4 pl-6 pr-16 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 aspect-square rounded-full bg-primary flex items-center justify-center text-white hover:scale-105 transition-transform shadow-md"
                >
                  <Send className="w-4 h-4 ml-[-2px]" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center gap-3 py-4 text-emerald-700 bg-emerald-50 rounded-full border border-emerald-200 shadow-sm"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">Welcome aboard. The future is bright.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
