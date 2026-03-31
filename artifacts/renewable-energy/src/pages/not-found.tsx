import { motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground overflow-hidden relative">
      <div className="absolute inset-0 bg-primary/5 -skew-y-12 transform origin-top-left -z-10" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center z-10 p-8 glass-panel max-w-lg mx-auto"
      >
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
          <Leaf className="w-8 h-8 text-primary" />
        </div>
        
        <h1 className="text-6xl font-black mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4 text-white/80">Lost in the Wilderness</h2>
        <p className="text-white/60 mb-8">
          The page you are looking for has returned to nature. Let's get you back on the sustainable path.
        </p>
        
        <Link href="/" className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-full hover:scale-105 transition-transform duration-300 inline-block shadow-[0_0_20px_rgba(0,212,200,0.3)]">
          Return Home
        </Link>
      </motion.div>
    </div>
  );
}
