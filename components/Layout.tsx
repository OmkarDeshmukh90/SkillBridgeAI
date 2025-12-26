
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (view: 'HOME' | 'DASHBOARD' | 'RESOURCES' | 'CERTIFICATIONS') => void;
  currentView: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentView }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => onNavigate('HOME')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">SkillBridge<span className="text-indigo-600">AI</span></span>
          </button>
          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <button 
              onClick={() => onNavigate('DASHBOARD')}
              className={`transition-colors ${currentView === 'DASHBOARD' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onNavigate('CERTIFICATIONS')}
              className={`transition-colors ${currentView === 'CERTIFICATIONS' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              Certifications
            </button>
            <button 
              onClick={() => onNavigate('RESOURCES')}
              className={`transition-colors ${currentView === 'RESOURCES' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-indigo-600'}`}
            >
              Resources
            </button>
            <button 
              className="text-slate-600 hover:text-indigo-600 transition-colors"
              onClick={() => alert("History feature coming soon to your persistent profile!")}
            >
              History
            </button>
          </nav>
        </div>
      </header>
      <main className="flex-grow max-w-7xl mx-auto px-4 py-8 w-full">
        {children}
      </main>
      <footer className="bg-slate-50 border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} SkillBridge AI. Powered by Gemini 3.
        </div>
      </footer>
    </div>
  );
};
