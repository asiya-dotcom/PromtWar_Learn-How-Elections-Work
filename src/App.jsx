import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import ReactGA from 'react-ga4';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Guide from './pages/Guide';
import Simulation from './pages/Simulation';
import Chat from './pages/Chat';
import Quiz from './pages/Quiz';
import Articles from './pages/Articles';

// Initialize Google Analytics with a dummy ID
ReactGA.initialize("G-DUMMYID123");

function App() {
  useEffect(() => {
    // Track initial page load
    ReactGA.send({ hitType: "pageview", page: window.location.pathname, title: "App Initialization" });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-brand-200 selection:text-brand-900">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/articles" element={<Articles />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
