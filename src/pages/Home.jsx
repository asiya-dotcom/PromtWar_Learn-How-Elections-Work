import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, MessageSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-6">
          Educational Interactive Platform
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Learn How <span className="text-brand-600">Elections Work</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 leading-relaxed">
          Demystify the democratic process. Explore our step-by-step interactive guide, 
          try out a voting simulation, and get your questions answered by our AI assistant.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/guide" 
            className="flex items-center justify-center gap-2 bg-brand-600 text-white px-8 py-4 rounded-xl font-medium hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30 hover:shadow-brand-500/50 hover:-translate-y-0.5"
          >
            Start Learning
            <ArrowRight className="w-5 h-5" />
          </Link>
          
          <Link 
            to="/simulation" 
            className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-medium hover:border-brand-300 hover:bg-brand-50 transition-all"
          >
            <PlayCircle className="w-5 h-5 text-brand-500" />
            Try Voting Simulation
          </Link>
          
          <Link 
            to="/chat" 
            className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-medium hover:border-brand-300 hover:bg-brand-50 transition-all"
          >
            <MessageSquare className="w-5 h-5 text-brand-500" />
            Ask Questions
          </Link>
        </div>
      </motion.div>
      
      {/* Decorative background elements can go here */}
    </div>
  );
}
