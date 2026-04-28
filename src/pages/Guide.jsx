import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ELECTION_STEPS } from '../data/mockData';
import { ChevronRight, ChevronLeft, FileText, Megaphone, CheckSquare, BarChart, Trophy } from 'lucide-react';
import ReactGA from 'react-ga4';

const iconMap = {
  FileText: FileText,
  Megaphone: Megaphone,
  CheckSquare: CheckSquare,
  BarChart: BarChart,
  Trophy: Trophy,
};

export default function Guide() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/guide", title: "Guide Page" });
  }, []);

  const handleNext = () => {
    if (currentStepIndex < ELECTION_STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const currentStep = ELECTION_STEPS[currentStepIndex];
  const IconComponent = iconMap[currentStep.iconName];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">The Election Process</h2>
        <p className="text-slate-600">Understand how a democratic election works, step by step.</p>
      </div>

      {/* Progress Bar / Timeline */}
      <div className="mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0 rounded-full"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-brand-500 -translate-y-1/2 z-0 rounded-full transition-all duration-500 ease-in-out"
          style={{ width: `${(currentStepIndex / (ELECTION_STEPS.length - 1)) * 100}%` }}
        ></div>
        
        <div className="flex justify-between relative z-10">
          {ELECTION_STEPS.map((step, index) => {
            const isCompleted = index <= currentStepIndex;
            const isActive = index === currentStepIndex;
            
            return (
              <button 
                key={step.id}
                onClick={() => setCurrentStepIndex(index)}
                className={`flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-full p-1`}
                aria-label={`Go to step ${index + 1}: ${step.title}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-colors duration-300 ${
                    isActive ? 'bg-brand-600 border-brand-200 text-white' :
                    isCompleted ? 'bg-brand-500 border-white text-white' : 'bg-slate-100 border-white text-slate-400'
                  }`}
                >
                  {index + 1}
                </div>
                <span className={`mt-2 text-xs font-medium hidden sm:block ${isActive ? 'text-brand-700' : 'text-slate-500'}`}>
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content Card */}
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8 md:p-12 min-h-[300px] flex flex-col justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 bg-brand-50 rounded-2xl flex items-center justify-center mb-6 text-brand-600">
              {IconComponent && <IconComponent className="w-10 h-10" />}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{currentStep.title}</h3>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              {currentStep.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={handlePrev}
          disabled={currentStepIndex === 0}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all focus:ring-2 focus:ring-brand-500 focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>
        
        <div className="text-sm font-medium text-slate-500">
          Step {currentStepIndex + 1} of {ELECTION_STEPS.length}
        </div>

        <button
          onClick={handleNext}
          disabled={currentStepIndex === ELECTION_STEPS.length - 1}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-brand-500/20 focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 focus:outline-none"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
