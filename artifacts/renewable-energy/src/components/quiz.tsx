import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield } from "lucide-react";

const questions = [
  {
    question: "What percentage of global electricity comes from renewables?",
    options: ["Under 10%", "Around 30%", "Over 50%", "Nearly 80%"],
    answer: 1,
  },
  {
    question: "Which renewable energy source employs the most people globally?",
    options: ["Wind", "Hydropower", "Solar PV", "Biomass"],
    answer: 2,
  },
  {
    question: "What is the most effective way for an individual to reduce their carbon footprint?",
    options: ["Recycling paper", "Living car-free", "Using LED bulbs", "Washing clothes in cold water"],
    answer: 1,
  },
  {
    question: "What produces the most greenhouse gas emissions?",
    options: ["Agriculture", "Transportation", "Energy Production", "Industry"],
    answer: 2,
  },
  {
    question: "How long does a typical solar panel last?",
    options: ["5-10 years", "10-15 years", "25-30 years", "50+ years"],
    answer: 2,
  },
];

export default function Quiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (idx: number) => {
    if (idx === questions[currentQ].answer) setScore((s) => s + 1);
    if (currentQ < questions.length - 1) setCurrentQ((c) => c + 1);
    else setShowResult(true);
  };

  const reset = () => { setCurrentQ(0); setScore(0); setShowResult(false); };

  let badge = "Eco Novice";
  let badgeColor = "text-gray-500";
  let badgeBg = "bg-gray-50";
  if (score >= 3) { badge = "Eco Warrior"; badgeColor = "text-primary"; badgeBg = "bg-green-50"; }
  if (score === 5) { badge = "Planet Guardian"; badgeColor = "text-emerald-600"; badgeBg = "bg-emerald-50"; }

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Test Your <span className="text-gradient">Knowledge</span>
          </h2>
          <p className="text-gray-500">How much do you know about renewable energy?</p>
        </div>

        <div className="bg-white rounded-3xl border border-green-100 shadow-xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={`q-${currentQ}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="text-sm font-semibold text-primary">
                    Question {currentQ + 1} of {questions.length}
                  </span>
                  <div className="flex gap-1.5">
                    {questions.map((_, i) => (
                      <div
                        key={i}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          i <= currentQ ? "bg-primary" : "bg-green-100"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl font-semibold mb-8 text-gray-900 leading-relaxed">
                  {questions[currentQ].question}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questions[currentQ].options.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(i)}
                      className="p-4 rounded-xl border-2 border-green-100 bg-green-50 hover:bg-primary hover:border-primary hover:text-white text-gray-800 text-left transition-all duration-200 font-medium"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className={`w-24 h-24 rounded-full ${badgeBg} flex items-center justify-center mx-auto mb-6`}>
                  <Shield className={`w-12 h-12 ${badgeColor}`} />
                </div>
                <h3 className="text-4xl font-bold mb-2 text-gray-900">
                  {score}/{questions.length}
                </h3>
                <p className="text-xl mb-8 text-gray-600">
                  Rank: <span className={`font-bold ${badgeColor}`}>{badge}</span>
                </p>

                <button
                  onClick={reset}
                  className="px-8 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-colors"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
