
import React from 'react';
import { SavedAnalysis } from '../types';

interface DashboardProps {
  history: SavedAnalysis[];
  onSelectPath: (path: SavedAnalysis) => void;
  onNewAnalysis: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ history, onSelectPath, onNewAnalysis }) => {
  const totalXP = history.reduce((acc, path) => {
    const combinedIndices = new Set([...path.completedStepIndices, ...path.syncedStepIndices]);
    const pathXP = Array.from(combinedIndices).reduce((sum, idx) => sum + (path.learningPath[idx]?.xpReward || 0), 0);
    return acc + pathXP;
  }, 0);

  const totalSkills = new Set(history.flatMap(p => p.extractedSkills.map(s => s.name))).size;
  const pathsCompleted = history.filter(p => {
    const combined = new Set([...p.completedStepIndices, ...p.syncedStepIndices]);
    return combined.size === p.learningPath.length && p.learningPath.length > 0;
  }).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Career Dashboard</h1>
          <p className="text-slate-500 mt-1">Track your growth and manage your learning journeys</p>
        </div>
        <button
          onClick={onNewAnalysis}
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Path Analysis
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-indigo-600 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className="text-3xl font-black text-slate-900">{totalXP.toLocaleString()}</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Lifetime Mastery XP</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-purple-600 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="text-3xl font-black text-slate-900">{totalSkills}</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Unique Skills Verified</div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="text-green-600 mb-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div className="text-3xl font-black text-slate-900">{pathsCompleted} / {history.length}</div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Paths Mastered</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-800">Your Career Paths</h3>
          {history.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-slate-900 font-bold">No paths yet</h4>
              <p className="text-slate-500 text-sm mt-1 max-w-xs mx-auto">Analyze your resume or background to generate your first professional roadmap.</p>
              <button
                onClick={onNewAnalysis}
                className="mt-6 text-indigo-600 font-bold text-sm hover:underline"
              >
                Start first analysis →
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((path) => {
                const combined = new Set([...path.completedStepIndices, ...path.syncedStepIndices]);
                const progress = (combined.size / path.learningPath.length) * 100;
                return (
                  <button
                    key={path.id}
                    onClick={() => onSelectPath(path)}
                    className="bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-indigo-300 hover:shadow-md transition-all group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded">
                        {new Date(path.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1 line-clamp-1">{path.targetRole}</h4>
                    <p className="text-xs text-slate-500 mb-4">{path.learningPath.length} Learning Steps</p>
                    
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 rounded-full transition-all" 
                          style={{ width: `${progress}%` }} 
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <h3 className="text-lg font-bold text-slate-800">Skill Distribution</h3>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            {history.length > 0 ? (
              <div className="space-y-4">
                {Array.from(new Set(history.flatMap(p => p.extractedSkills.map(s => s.category))))
                  .slice(0, 5)
                  .map(cat => {
                    const count = history.flatMap(p => p.extractedSkills).filter(s => s.category === cat).length;
                    return (
                      <div key={cat}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-slate-700">{cat}</span>
                          <span className="text-[10px] font-bold text-slate-400">{count} Skills</span>
                        </div>
                        <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-slate-200 rounded-full" 
                            style={{ width: `${Math.min((count / 10) * 100, 100)}%` }} 
                          />
                        </div>
                      </div>
                    );
                  })
                }
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-xs text-slate-400 font-medium italic">No skill data available.</p>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-6 rounded-2xl text-white shadow-xl">
            <h4 className="font-bold text-lg mb-2">Pro Tip</h4>
            <p className="text-xs leading-relaxed opacity-90">
              Connect platforms like <strong>freeCodeCamp</strong> or <strong>Coursera</strong> in your journey view to automatically track progress and earn XP faster!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
