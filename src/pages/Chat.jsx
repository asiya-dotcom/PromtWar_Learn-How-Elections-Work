import { useState, useRef, useEffect } from 'react';
import { CHAT_RESPONSES } from '../data/mockData';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactGA from 'react-ga4';

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: "Hi! I'm your Election Guide Assistant. Ask me anything about how elections work!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/chat", title: "Chat Page" });
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    const newUserMsg = { id: Date.now(), type: 'user', text: userText };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');
    setIsLoading(true);
    ReactGA.event({ category: "Chat", action: "User Message Sent" });

    // Simulated AI Processing Delay to bypass OpenAI Billing issues
    setTimeout(() => {
      const lowerInput = userText.toLowerCase();
      let replyText = "I'm a simulated learning assistant! To ask me real questions, you can ask things like 'How do I vote?', 'What is NOTA?', or 'Who can vote?'.";
      
      if (lowerInput.includes('vote') && lowerInput.includes('how')) {
        replyText = CHAT_RESPONSES["how do i vote"];
      } else if (lowerInput.includes('nota')) {
        replyText = CHAT_RESPONSES["what is nota"];
      } else if (lowerInput.includes('who can')) {
        replyText = CHAT_RESPONSES["who can vote"];
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        replyText = "Hello! Ready to learn about elections? Pick a suggestion below or ask a question!";
      } else if (lowerInput.includes('age') || lowerInput.includes('old')) {
        replyText = "In most democracies, you must be at least 18 years old to cast a vote.";
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: replyText }]);
      setIsLoading(false);
    }, 1500); // 1.5 seconds delay to feel like an AI typing
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
  };

  const suggestions = ["How do I vote?", "What is NOTA?", "Who can vote?"];

  return (
    <div className="max-w-2xl mx-auto h-[calc(100vh-10rem)] py-6 flex flex-col">
      <div className="bg-white rounded-t-2xl shadow-sm border border-b-0 border-slate-200 p-4 flex items-center gap-3">
        <div className="bg-brand-100 p-2 rounded-lg text-brand-600">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h2 className="font-bold text-slate-800">Election Assistant</h2>
          <p className="text-xs text-slate-500">Simulated AI Mode (Free)</p>
        </div>
      </div>

      <div className="flex-1 bg-slate-50 border-x border-slate-200 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.type === 'user' ? 'bg-slate-200 text-slate-600' : 'bg-brand-600 text-white'
                }`}>
                  {msg.type === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
                </div>
                <div className={`p-4 rounded-2xl ${
                  msg.type === 'user' 
                    ? 'bg-slate-900 text-white rounded-tr-sm' 
                    : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-brand-600 text-white">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm flex gap-1 items-center">
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-white p-4 rounded-b-2xl shadow-sm border border-t-0 border-slate-200">
        <div className="flex flex-wrap gap-2 mb-4">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(s)}
              disabled={isLoading}
              className="text-xs flex items-center gap-1 bg-brand-50 text-brand-700 px-3 py-1.5 rounded-full hover:bg-brand-100 transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-3 h-3" />
              {s}
            </button>
          ))}
        </div>
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder={isLoading ? "AI is thinking..." : "Ask me anything..."}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all disabled:opacity-50"
            aria-label="Chat input"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 disabled:opacity-50 transition-colors"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
