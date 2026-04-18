import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl glass rounded-full px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="font-bold text-xl tracking-tight">HelpHub AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-accent' : 'text-charcoal/60 hover:text-charcoal'}`}>Home</Link>
          <Link to="/explore" className={`text-sm font-medium transition-colors ${isActive('/explore') ? 'text-accent' : 'text-charcoal/60 hover:text-charcoal'}`}>Explore</Link>
          <Link to="/leaderboard" className={`text-sm font-medium transition-colors ${isActive('/leaderboard') ? 'text-accent' : 'text-charcoal/60 hover:text-charcoal'}`}>Leaderboard</Link>
          <Link to="/notifications" className={`text-sm font-medium transition-colors ${isActive('/notifications') ? 'text-accent' : 'text-charcoal/60 hover:text-charcoal'}`}>Notifications</Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden lg:block bg-charcoal/5 px-4 py-2 rounded-full text-xs font-semibold text-charcoal/60">
          Live community signals
        </div>
        <Link 
          to="/create-request" 
          className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-accent/20"
        >
          <Plus size={18} />
          <span>Create Request</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
