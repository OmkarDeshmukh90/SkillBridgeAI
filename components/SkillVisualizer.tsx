import React from 'react';
import { ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell } from 'recharts';
import { AnalysisResult, ProficiencyLevel, Skill } from '../types';

interface SkillVisualizerProps {
  result: AnalysisResult;
}

const levelToValue = (level: string) => {
  switch (level) {
    case ProficiencyLevel.EXPERT: return 4;
    case ProficiencyLevel.ADVANCED: return 3;
    case ProficiencyLevel.INTERMEDIATE: return 2;
    case ProficiencyLevel.BEGINNER: return 1;
    default: return 0;
  }
};

const getProficiencyColor = (level: string) => {
  switch (level) {
    case ProficiencyLevel.EXPERT: return 'bg-purple-100 text-purple-700 border-purple-200';
    case ProficiencyLevel.ADVANCED: return 'bg-blue-100 text-blue-700 border-blue-200';
    case ProficiencyLevel.INTERMEDIATE: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    case ProficiencyLevel.BEGINNER: return 'bg-slate-100 text-slate-700 border-slate-200';
    default: return 'bg-slate-50 text-slate-400 border-slate-100';
  }
};

export const SkillVisualizer: React.FC<SkillVisualizerProps> = ({ result }) => {
  // Group skills by category
  const skillsByCategory = result.extractedSkills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const gapData = result.gaps.map(g => ({
    name: g.skillName,
    gapSize: levelToValue(g.targetLevel) - levelToValue(g.currentLevel),
    priority: g.priority
  })).sort((a, b) => b.gapSize - a.gapSize).slice(0, 6);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#6366f1';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
      {/* Replaced Radar Chart with Skills Inventory Matrix */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Skills Inventory</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-1 rounded">By Category</span>
        </div>
        
        <div className="flex-grow overflow-y-auto max-h-[320px] pr-2 space-y-4 scrollbar-thin scrollbar-thumb-slate-200">
          {/* Fix: Explicitly cast Object.entries to fix 'unknown' type inference on 'skills' array in line 68 */}
          {(Object.entries(skillsByCategory) as [string, Skill[]][]).map(([category, skills]) => (
            <div key={category} className="space-y-2">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-wider ml-1">{category}</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, idx) => (
                  <div 
                    key={idx} 
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center space-x-2 transition-all hover:shadow-sm ${getProficiencyColor(skill.proficiency)}`}
                  >
                    <span>{skill.name}</span>
                    <span className="w-1 h-1 rounded-full bg-current opacity-30"></span>
                    <span className="text-[9px] uppercase tracking-tighter opacity-80">{skill.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {Object.keys(skillsByCategory).length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
              No skills extracted.
            </div>
          )}
        </div>
        
        <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
          <div className="flex items-center space-x-3">
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-400 mr-1"></span> Expert</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-400 mr-1"></span> Advanced</span>
            <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-indigo-400 mr-1"></span> Interm.</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-slate-800">Top Priority Gaps</h3>
          <span className="text-[10px] font-bold text-red-400 uppercase tracking-widest bg-red-50 px-2 py-1 rounded">Immediate Growth</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={gapData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis type="number" hide />
              <YAxis 
                dataKey="name" 
                type="category" 
                width={100} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 600 }} 
                axisLine={false}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="gapSize" radius={[0, 6, 6, 0]} barSize={20}>
                {gapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getPriorityColor(entry.priority)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center space-x-4">
          <div className="flex items-center text-[10px] font-bold text-slate-500">
            <span className="w-3 h-3 bg-[#ef4444] rounded-sm mr-1.5"></span> High
          </div>
          <div className="flex items-center text-[10px] font-bold text-slate-500">
            <span className="w-3 h-3 bg-[#f59e0b] rounded-sm mr-1.5"></span> Medium
          </div>
          <div className="flex items-center text-[10px] font-bold text-slate-500">
            <span className="w-3 h-3 bg-[#10b981] rounded-sm mr-1.5"></span> Low
          </div>
        </div>
      </div>
    </div>
  );
};