import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CANDIDATES } from '../data/mockData';
import { UserCheck, ShieldAlert, Vote, CheckCircle2 } from 'lucide-react';
import ReactGA from 'react-ga4';

export default function Simulation() {
  const [step, setStep] = useState(1);
  const [age, setAge] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/simulation", title: "Simulation Page" });
  }, []);

  const handleAgeSubmit = (e) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);
    if (!age || isNaN(ageNum)) return;
    
    if (ageNum >= 18) {
      setStep(2); // Eligible, go to vote
      ReactGA.event({ category: "Simulation", action: "Eligible User" });
    } else {
      setStep(0); // Not eligible
      ReactGA.event({ category: "Simulation", action: "Ineligible User" });
    }
  };

  const handleVote = () => {
    if (selectedCandidate) {
      setStep(3); // Result
      ReactGA.event({ category: "Simulation", action: "Vote Cast", label: selectedCandidate.party });
    }
  };

  const resetSimulation = () => {
    setStep(1);
    setAge('');
    setSelectedCandidate(null);
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden min-h-[400px]">
        <div className="bg-slate-50 border-b border-slate-100 p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Vote className="text-brand-600" /> Voting Booth Simulator
          </h2>
          {step > 0 && <span className="text-sm font-medium text-slate-500">Step {step} of 3</span>}
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center text-center max-w-md mx-auto"
              >
                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 mb-6">
                  <UserCheck className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Check Eligibility</h3>
                <p className="text-slate-600 mb-8">Before you can vote, we need to verify if you are legally eligible. How old are you?</p>
                
                <form onSubmit={handleAgeSubmit} className="w-full">
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all mb-4 text-center text-lg"
                    min="1"
                    max="120"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-brand-600 text-white font-semibold py-3 rounded-xl hover:bg-brand-700 transition-colors shadow-md shadow-brand-500/20"
                  >
                    Verify Age
                  </button>
                </form>
              </motion.div>
            )}

            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center max-w-md mx-auto py-8"
              >
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-6">
                  <ShieldAlert className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Not Eligible Yet</h3>
                <p className="text-slate-600 mb-8">
                  You must be at least 18 years old to vote in most democratic elections. 
                  Don't worry, you can still learn about the process so you're ready when the time comes!
                </p>
                <button
                  onClick={resetSimulation}
                  className="px-6 py-3 bg-slate-100 text-slate-700 font-medium rounded-xl hover:bg-slate-200 transition-colors"
                >
                  Start Over
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Cast Your Vote</h3>
                  <p className="text-slate-600">Select a candidate below. Your vote is secret.</p>
                </div>

                <div className="space-y-4 mb-8">
                  {CANDIDATES.map((candidate) => (
                    <button
                      key={candidate.id}
                      onClick={() => setSelectedCandidate(candidate)}
                      className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                        selectedCandidate?.id === candidate.id 
                          ? 'border-brand-500 bg-brand-50' 
                          : 'border-slate-200 hover:border-brand-300 bg-white'
                      }`}
                      aria-pressed={selectedCandidate?.id === candidate.id}
                    >
                      <div className="text-left">
                        <div className="font-bold text-lg text-slate-900">{candidate.name}</div>
                        <div className="text-sm text-slate-500">{candidate.party}</div>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedCandidate?.id === candidate.id ? 'border-brand-500 bg-brand-500' : 'border-slate-300'
                      }`}>
                        {selectedCandidate?.id === candidate.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <button onClick={resetSimulation} className="px-6 py-3 text-slate-500 hover:text-slate-700 font-medium">
                    Cancel
                  </button>
                  <button
                    onClick={handleVote}
                    disabled={!selectedCandidate}
                    className="px-8 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-brand-500/20"
                  >
                    Confirm Vote
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-8"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 shadow-inner">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Vote Successfully Cast!</h3>
                <div className="bg-slate-50 rounded-xl p-6 mb-8 w-full max-w-sm border border-slate-200">
                  <p className="text-sm text-slate-500 mb-1">You voted for</p>
                  <p className="text-xl font-bold text-slate-900">{selectedCandidate.name}</p>
                  <p className="text-slate-600">{selectedCandidate.party}</p>
                </div>
                <p className="text-slate-600 mb-8 max-w-md">
                  In a real election, your vote is encrypted and securely stored. Every single vote counts towards deciding the final winner!
                </p>
                <button
                  onClick={resetSimulation}
                  className="px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-800 transition-colors"
                >
                  Try Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
