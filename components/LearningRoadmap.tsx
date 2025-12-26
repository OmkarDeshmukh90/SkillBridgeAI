
import React, { useState } from 'react';
import { AnalysisResult, PlatformConnection, SavedAnalysis } from '../types';

interface LearningRoadmapProps {
  result: SavedAnalysis;
  connections: PlatformConnection[];
  onUpdateConnections: (connections: PlatformConnection[]) => void;
  onUpdateProgress: (completed: number[], synced: number[]) => void;
}

export const LearningRoadmap: React.FC<LearningRoadmapProps> = ({ 
  result, 
  connections, 
  onUpdateConnections, 
  onUpdateProgress 
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [showIntegrations, setShowIntegrations] = useState(false);

  const toggleStep = (index: number) => {
    if (result.syncedStepIndices.includes(index)) return;
    
    let newCompleted;
    if (result.completedStepIndices.includes(index)) {
      newCompleted = result.completedStepIndices.filter(i => i !== index);
    } else {
      newCompleted = [...result.completedStepIndices, index];
    }
    onUpdateProgress(newCompleted, result.syncedStepIndices);
  };

  const handleSync = async () => {
    const activeConns = connections.filter(c => c.connected);
    if (activeConns.length === 0) {
      setShowIntegrations(true);
      return;
    }

    setIsSyncing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newSyncs: number[] = [];
    result.learningPath.forEach((step, idx) => {
      const hasMatch = step.resources.some(res => {
        const url = res.url.toLowerCase();
        return activeConns.some(conn => {
          if (conn.id === 'fcc' && url.includes('freecodecamp.org')) return true;
          if (conn.id === 'coursera' && url.includes('coursera.org')) return true;
          if (conn.id === 'youtube' && url.includes('youtube.com')) return true;
          return false;
        });
      });
      
      if (hasMatch && Math.random() > 0.3) {
        newSyncs.push(idx);
      }
    });

    const combinedSyncs = Array.from(new Set([...result.syncedStepIndices, ...newSyncs]));
    const filteredCompleted = result.completedStepIndices.filter(idx => !combinedSyncs.includes(idx));
    
    onUpdateProgress(filteredCompleted, combinedSyncs);
    onUpdateConnections(connections.map(c => ({ 
      ...c, 
      lastSync: c.connected ? new Date().toLocaleTimeString() : c.lastSync 
    })));
    setIsSyncing(false);
  };

  const toggleConnection = (id: string) => {
    onUpdateConnections(connections.map(c => 
      c.id === id ? { ...c, connected: !c.connected, lastSync: !c.connected ? undefined : c.lastSync } : c
    ));
  };

  const combinedIndices = new Set([...result.completedStepIndices, ...result.syncedStepIndices]);
  const totalXp = Array.from(combinedIndices).reduce((acc, idx) => acc + (result.learningPath[idx]?.xpReward || 0), 0);
  const totalPossibleXp = result.learningPath.reduce((acc, s) => acc + s.xpReward, 0);

  const calculateLevel = (xp: number) => {
    const level = Math.floor(xp / 1000) + 1;
    const progress = (xp % 1000) / 10;
    const ranks = ['Apprentice', 'Practitioner', 'Specialist', 'Expert', 'Master', 'Grandmaster'];
    const rank = ranks[Math.min(level - 1, ranks.length - 1)];
    return { level, progress, rank };
  };

  const { level, progress, rank } = calculateLevel(totalXp);

  const getResourceIcon = (type: string, url: string) => {
    const lowerUrl = url.toLowerCase();
    if (lowerUrl.includes('freecodecamp.org')) return (
      <svg className="w-3.5 h-3.5 mr-1.5 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.5 12c0 3.037-2.463 5.5-5.5 5.5S6.5 15.037 6.5 12 8.963 6.5 12 6.5s5.5 2.463 5.5 5.5zM0 12c0 6.627 5.373 12 12 12s12-5.373 12-12S18.627 0 12 0 0 5.373 0 12z"/>
      </svg>
    );
    if (lowerUrl.includes('coursera.org')) return (
      <svg className="w-3.5 h-3.5 mr-1.5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.5 18.5v-13h17v13H3.5zM5 17h14v-10H5v10zM12 9l3 3-3 3-1.5-1.5 1.5-1.5-1.5-1.5 1.5-1.5z"/>
      </svg>
    );
    return <svg className="w-3 h-3 mr-1.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
  };

  return (
    <div className="space-y-8 pb-20">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-20 z-40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <div className="text-center">
                <div className="text-[10px] uppercase font-bold opacity-70 leading-none mb-1">Level</div>
                <div className="text-2xl font-black leading-none">{level}</div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{rank}</h3>
              <div className="flex items-center text-xs text-slate-500 mt-0.5">
                <span className="truncate max-w-[150px]">{result.targetRole}</span>
                <span className="mx-2">•</span>
                <button 
                  onClick={() => setShowIntegrations(!showIntegrations)}
                  className="text-indigo-600 font-bold hover:underline"
                >
                  Manage Integrations
                </button>
              </div>
            </div>
          </div>

          <div className="flex-grow max-w-md">
            <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wider">
              <span>Next Level: {Math.round(progress)}%</span>
              <span>{totalXp} / {totalPossibleXp} XP Collected</span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5">
              <div 
                className={`h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 bg-[length:200%_auto] rounded-full transition-all duration-1000 ease-out animate-[gradient_3s_linear_infinite]`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center space-x-2 shadow-sm ${
                isSyncing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95'
              }`}
            >
              <svg className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{isSyncing ? 'Syncing...' : 'Sync Progress'}</span>
            </button>
          </div>
        </div>

        {showIntegrations && (
          <div className="mt-6 pt-6 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Connect Learning Platforms</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {connections.map(conn => (
                <div key={conn.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-800">{conn.name}</div>
                    <div className="text-[10px] text-slate-500">{conn.connected ? `Connected • ${conn.lastSync || 'Syncing...'}` : 'Not connected'}</div>
                  </div>
                  <button 
                    onClick={() => toggleConnection(conn.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      conn.connected ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
                    }`}
                  >
                    {conn.connected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Mastery Journey</h2>
        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-slate-100" />
          <div className="space-y-12 relative">
            {result.learningPath.map((step, idx) => {
              const isSynced = result.syncedStepIndices.includes(idx);
              const isCompleted = result.completedStepIndices.includes(idx) || isSynced;
              
              return (
                <div key={idx} className={`relative pl-12 md:pl-20 transition-all duration-500 ${isCompleted ? 'opacity-60' : ''}`}>
                  <button 
                    onClick={() => toggleStep(idx)}
                    disabled={isSynced}
                    className={`absolute left-0 md:left-4 w-9 h-9 rounded-xl border-4 border-white z-10 flex items-center justify-center transition-all ${
                      isSynced ? 'bg-indigo-500 text-white shadow-lg ring-4 ring-indigo-50' : 
                      isCompleted ? 'bg-green-500 text-white shadow-lg' : 'bg-slate-200 text-transparent hover:bg-indigo-600 hover:text-white group'
                    }`}
                  >
                    {isSynced ? (
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2zm0-7h2v5h-2z" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  
                  <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-10">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded shadow-sm ${
                          isSynced ? 'bg-indigo-600 text-white' : 
                          isCompleted ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}>
                          {isSynced ? 'Verified Sync' : isCompleted ? 'Completed' : `Phase 0${idx + 1}`}
                        </span>
                        <div className="flex items-center text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-100">
                          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                          </svg>
                          {step.xpReward} XP
                        </div>
                      </div>
                      <h4 className={`text-xl font-bold text-slate-900 mb-2 transition-all ${isCompleted ? 'line-through decoration-slate-300' : ''}`}>
                        {step.title}
                      </h4>
                      <p className="text-slate-600 mb-4 leading-relaxed text-sm max-w-2xl">{step.description}</p>
                    </div>

                    <div className="lg:w-80 mt-4 lg:mt-0">
                      <div className={`bg-slate-50/50 rounded-2xl p-5 border border-slate-100 transition-colors ${isSynced ? 'bg-indigo-50/20 border-indigo-100' : isCompleted ? 'bg-green-50/20' : ''}`}>
                        <div className="flex items-center justify-between mb-4">
                          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resources</h5>
                        </div>
                        <div className="space-y-2">
                          {step.resources.map((res, rIdx) => (
                            <a 
                              key={rIdx} 
                              href={res.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className={`group block p-3 bg-white rounded-xl transition-all border border-slate-200 hover:shadow-md hover:-translate-y-0.5`}
                            >
                              <div className="flex items-center font-bold text-slate-700 text-xs transition-colors">
                                {getResourceIcon(res.type, res.url)}
                                <span className="line-clamp-1">{res.title}</span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
