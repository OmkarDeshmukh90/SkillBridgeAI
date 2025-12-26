
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { InputSection } from './components/InputSection';
import { SkillVisualizer } from './components/SkillVisualizer';
import { LearningRoadmap } from './components/LearningRoadmap';
import { Dashboard } from './components/Dashboard';
import { Resources } from './components/Resources';
import { Certifications } from './components/Certifications';
import { analyzeSkills } from './services/geminiService';
import { AnalysisResult, SavedAnalysis, PlatformConnection } from './types';

type View = 'HOME' | 'DASHBOARD' | 'RESULT' | 'RESOURCES' | 'CERTIFICATIONS';

const SUPPORTED_PLATFORMS: PlatformConnection[] = [
  { id: 'fcc', name: 'freeCodeCamp', connected: false },
  { id: 'coursera', name: 'Coursera', connected: false },
  { id: 'youtube', name: 'YouTube', connected: false },
];

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [activeResult, setActiveResult] = useState<SavedAnalysis | null>(null);
  const [history, setHistory] = useState<SavedAnalysis[]>([]);
  const [connections, setConnections] = useState<PlatformConnection[]>(SUPPORTED_PLATFORMS);
  const [error, setError] = useState<string | null>(null);

  // Initialize App State from LocalStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('skillbridge_history');
    const savedView = localStorage.getItem('skillbridge_last_view');
    const savedActiveId = localStorage.getItem('skillbridge_active_path_id');
    const savedConns = localStorage.getItem('platform_connections');

    let loadedHistory: SavedAnalysis[] = [];
    if (savedHistory) {
      try {
        loadedHistory = JSON.parse(savedHistory);
        setHistory(loadedHistory);
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    if (savedConns) {
      try {
        setConnections(JSON.parse(savedConns));
      } catch (e) {
        console.error("Failed to parse connections", e);
      }
    }

    if (savedView) {
      const view = savedView as View;
      setCurrentView(view);
      
      if (view === 'RESULT' && savedActiveId && loadedHistory.length > 0) {
        const found = loadedHistory.find(h => h.id === savedActiveId);
        if (found) setActiveResult(found);
        else setCurrentView('HOME'); // Fallback if record deleted
      }
    }
  }, []);

  // Sync state changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('skillbridge_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('skillbridge_last_view', currentView);
  }, [currentView]);

  useEffect(() => {
    if (activeResult) {
      localStorage.setItem('skillbridge_active_path_id', activeResult.id);
    } else {
      localStorage.removeItem('skillbridge_active_path_id');
    }
  }, [activeResult]);

  useEffect(() => {
    localStorage.setItem('platform_connections', JSON.stringify(connections));
  }, [connections]);

  const handleAnalyze = async (data: string, type: 'resume' | 'questionnaire', targetRole: string) => {
    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeSkills(data, targetRole, type);
      
      const newResult: SavedAnalysis = {
        ...analysis,
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        completedStepIndices: [],
        syncedStepIndices: []
      };

      setHistory(prev => [newResult, ...prev]);
      setActiveResult(newResult);
      setCurrentView('RESULT');
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError('Analysis failed. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateResult = (updatedResult: SavedAnalysis) => {
    setActiveResult(updatedResult);
    setHistory(prev => prev.map(h => h.id === updatedResult.id ? updatedResult : h));
  };

  const handleSelectPath = (path: SavedAnalysis) => {
    setActiveResult(path);
    setCurrentView('RESULT');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: View) => {
    setCurrentView(view);
    if (view === 'HOME') {
      setActiveResult(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout onNavigate={handleNavigate} currentView={currentView}>
      <div className="max-w-5xl mx-auto space-y-12">
        {currentView === 'HOME' && (
          <>
            <div className="text-center py-12 px-4">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                Unlock Your Next <span className="text-indigo-600">Career Level</span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
                Our AI analyzes your current skills and maps out the exact steps you need to take to land your dream role.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                <span className="flex items-center text-slate-500">
                  <svg className="h-5 w-5 mr-1.5 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  Resume Analysis
                </span>
                <span className="flex items-center text-slate-500">
                  <svg className="h-5 w-5 mr-1.5 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  Gap Identification
                </span>
                <span className="flex items-center text-slate-500">
                  <svg className="h-5 w-5 mr-1.5 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  Learning Path
                </span>
              </div>
            </div>
            <InputSection onAnalyze={handleAnalyze} isLoading={loading} />
          </>
        )}

        {currentView === 'DASHBOARD' && (
          <Dashboard 
            history={history} 
            onSelectPath={handleSelectPath} 
            onNewAnalysis={() => handleNavigate('HOME')}
          />
        )}

        {currentView === 'RESOURCES' && (
          <Resources />
        )}

        {currentView === 'CERTIFICATIONS' && (
          <Certifications />
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center space-x-3">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-medium">{error}</p>
          </div>
        )}

        {currentView === 'RESULT' && activeResult && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Path to {activeResult.targetRole}</h2>
                <p className="text-slate-500 mt-1">AI-generated analysis based on your background</p>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={() => handleNavigate('DASHBOARD')}
                  className="inline-flex items-center px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 font-semibold transition-colors"
                >
                  <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Back to Dashboard
                </button>
              </div>
            </div>

            <SkillVisualizer result={activeResult} />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm col-span-1 md:col-span-2">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Why This Path?</h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {activeResult.overallSummary}
                </p>
              </div>
              <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
                <h3 className="text-lg font-bold mb-2">Analysis Stats</h3>
                <div className="space-y-3 mt-4">
                  <div className="flex justify-between items-center text-sm border-b border-indigo-500/50 pb-2">
                    <span className="opacity-80">Extracted Skills</span>
                    <span className="font-bold">{activeResult.extractedSkills.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-b border-indigo-500/50 pb-2">
                    <span className="opacity-80">Identified Gaps</span>
                    <span className="font-bold">{activeResult.gaps.length}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="opacity-80">Learning Steps</span>
                    <span className="font-bold">{activeResult.learningPath.length}</span>
                  </div>
                </div>
              </div>
            </div>

            <LearningRoadmap 
              result={activeResult} 
              connections={connections}
              onUpdateConnections={setConnections}
              onUpdateProgress={(completed, synced) => handleUpdateResult({
                ...activeResult,
                completedStepIndices: completed,
                syncedStepIndices: synced
              })}
            />
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
