import { Link, useLocation } from 'react-router-dom';
import { Vote } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/guide', label: 'Guide' },
    { path: '/simulation', label: 'Simulation' },
    { path: '/chat', label: 'Chat' },
    { path: '/quiz', label: 'Quiz' },
    { path: '/articles', label: 'Articles & Laws' },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors" aria-label="Home">
          <Vote className="h-6 w-6" />
          <span className="text-xl font-bold tracking-tight">Election Guide</span>
        </Link>
        <nav className="hidden md:flex space-x-1" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-md transition-all font-medium ${
                isActive(link.path) 
                  ? 'bg-brand-50 text-brand-700' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
              }`}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
