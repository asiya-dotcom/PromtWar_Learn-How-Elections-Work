import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QUIZ_QUESTIONS } from '../data/mockData';
import { CheckCircle, XCircle, Award, RotateCcw } from 'lucide-react';
import ReactGA from 'react-ga4';

export default function Quiz() {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/quiz", title: "Quiz Page" });
  }, []);

  const handleOptionSelect = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === QUIZ_QUESTIONS[currentQIndex].correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQIndex(c => c + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
      ReactGA.event({ category: "Quiz", action: "Quiz Completed", value: score });
    }
  };

  const restartQuiz = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  const question = QUIZ_QUESTIONS[currentQIndex];

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      {!showResults ? (
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-8">
          <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
            <h2 className="text-2xl font-bold text-slate-800">Knowledge Check</h2>
            <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-sm font-semibold">
              Question {currentQIndex + 1} of {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <h3 className="text-xl font-medium text-slate-900 mb-6">{question.question}</h3>

          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => {
              const isCorrect = index === question.correctAnswer;
              const isSelected = index === selectedOption;
              
              let btnClass = "border-slate-200 hover:border-brand-300 hover:bg-slate-50";
              if (isAnswered) {
                if (isCorrect) btnClass = "bg-green-50 border-green-500 text-green-900";
                else if (isSelected) btnClass = "bg-red-50 border-red-500 text-red-900";
                else btnClass = "opacity-50 border-slate-200";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleOptionSelect(index)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all flex justify-between items-center ${btnClass}`}
                >
                  <span className="font-medium">{option}</span>
                  {isAnswered && isCorrect && <CheckCircle className="text-green-500 w-5 h-5" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500 w-5 h-5" />}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="bg-brand-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md shadow-brand-500/20"
            >
              {currentQIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Results'}
            </button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-12 text-center"
        >
          <div className="w-24 h-24 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 mx-auto mb-6">
            <Award className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Quiz Completed!</h2>
          <p className="text-lg text-slate-600 mb-8">
            You scored <span className="font-bold text-brand-600 text-2xl">{score}</span> out of {QUIZ_QUESTIONS.length}.
          </p>
          
          <button
            onClick={restartQuiz}
            className="flex items-center justify-center gap-2 mx-auto bg-slate-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-slate-800 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Retake Quiz
          </button>
        </motion.div>
      )}
    </div>
  );
}
