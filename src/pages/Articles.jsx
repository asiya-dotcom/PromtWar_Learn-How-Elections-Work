import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { INDIAN_ELECTION_ARTICLES } from '../data/mockData';
import { Map, Shield, Users, Vote, Scale, ChevronDown, BookOpen } from 'lucide-react';
import ReactGA from 'react-ga4';

const iconMap = {
  Map: Map,
  Shield: Shield,
  Users: Users,
  Vote: Vote,
  Scale: Scale
};

export default function Articles() {
  const [expandedId, setExpandedId] = useState('constituency');

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/articles", title: "Articles Page" });
  }, []);

  const toggleExpand = (id) => {
    setExpandedId(prevId => prevId === id ? null : id);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-100 text-brand-600 rounded-2xl mb-4 shadow-sm">
          <BookOpen className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">Articles & Laws</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          The foundation of Indian democracy is built on the Constitution. 
          Explore the key rules that govern constituencies and ensure free, fair, and equal elections for all citizens.
        </p>
      </div>

      <div className="space-y-4">
        {INDIAN_ELECTION_ARTICLES.map((article) => {
          const isExpanded = expandedId === article.id;
          const IconComponent = iconMap[article.icon];

          return (
            <motion.div 
              key={article.id}
              className={`bg-white border rounded-2xl overflow-hidden transition-colors ${
                isExpanded ? 'border-brand-300 shadow-md shadow-brand-500/10' : 'border-slate-200 shadow-sm hover:border-brand-200'
              }`}
            >
              <button
                onClick={() => toggleExpand(article.id)}
                className="w-full flex items-center justify-between p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center gap-4 text-left">
                  <div className={`p-3 rounded-xl transition-colors ${isExpanded ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'}`}>
                    {IconComponent && <IconComponent className="w-6 h-6" />}
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">{article.title}</h2>
                </div>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-slate-400"
                >
                  <ChevronDown className="w-6 h-6" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 border-t border-slate-100 bg-slate-50">
                      <p className="text-slate-600 leading-relaxed pt-4">
                        {article.content}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
