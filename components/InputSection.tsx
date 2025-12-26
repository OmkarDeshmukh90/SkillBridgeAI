
import React, { useState } from 'react';

interface InputSectionProps {
  onAnalyze: (data: string, type: 'resume' | 'questionnaire', targetRole: string) => void;
  isLoading: boolean;
}

interface ValidationErrors {
  targetRole?: string;
  content?: string;
  diagnostic?: string[];
}

interface DiagnosticQuestion {
  id: string;
  label: string;
  placeholder: string;
}

const QUESTIONS: DiagnosticQuestion[] = [
  { id: 'current', label: 'Current Status', placeholder: 'e.g. Student, Junior Frontend, Backend transitioning to Fullstack' },
  { id: 'skills', label: 'Top Skills & Tools', placeholder: 'List what you already know well (e.g. HTML, Python, Git)' },
  { id: 'experience', label: 'Years of Experience', placeholder: 'How long have you been in tech or your current field?' },
  { id: 'interests', label: 'Learning Priorities', placeholder: 'What specific topics are you most excited to learn?' },
  { id: 'achievements', label: 'Key Achievements', placeholder: 'Briefly describe a project or achievement you are proud of' },
];

export const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isLoading }) => {
  const [targetRole, setTargetRole] = useState('');
  const [inputType, setInputType] = useState<'upload' | 'diagnostic'>('upload');
  const [diagnosticAnswers, setDiagnosticAnswers] = useState<Record<string, string>>({});
  const [fileContent, setFileContent] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setErrors(prev => ({ ...prev, content: undefined }));
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFileContent(event.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const handleDiagnosticChange = (id: string, value: string) => {
    setDiagnosticAnswers(prev => ({ ...prev, [id]: value }));
    if (errors.content) setErrors(prev => ({ ...prev, content: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!targetRole.trim()) {
      newErrors.targetRole = 'Please specify the role you are targeting.';
    }

    if (inputType === 'upload') {
      if (!fileContent.trim()) {
        newErrors.content = 'Please upload a file containing your background.';
      }
    } else {
      // Fix: Cast Object.values to string[] to ensure 'trim' property exists on 'a'
      const answeredCount = (Object.values(diagnosticAnswers) as string[]).filter(a => a.trim().length > 0).length;
      if (answeredCount < 2) {
        newErrors.content = 'Please answer at least two questions for an accurate analysis.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      let content = '';
      if (inputType === 'upload') {
        content = fileContent;
      } else {
        content = QUESTIONS.map(q => `${q.label}: ${diagnosticAnswers[q.id] || 'N/A'}`).join('\n');
      }
      onAnalyze(content, inputType === 'upload' ? 'resume' : 'questionnaire', targetRole.trim());
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Step 1: Your Goals</h2>
        <p className="text-slate-500 mb-6 text-sm">Tell us what you want to become, and we'll bridge the gap.</p>

        <div className="mb-10">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Target Role or Domain</label>
          <input
            type="text"
            placeholder="e.g. Senior Frontend Engineer, Data Scientist, Product Manager"
            className={`w-full px-4 py-3 rounded-xl border transition-all outline-none focus:ring-2 ${
              errors.targetRole 
                ? 'border-red-500 focus:ring-red-200 bg-red-50/30' 
                : 'border-slate-300 focus:ring-indigo-500 focus:border-transparent'
            }`}
            value={targetRole}
            onChange={(e) => {
              setTargetRole(e.target.value);
              if (errors.targetRole) setErrors(prev => ({ ...prev, targetRole: undefined }));
            }}
          />
          {errors.targetRole && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.targetRole}
            </p>
          )}
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-slate-700 mb-4">Step 2: Your Background</label>
          <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
            <button
              onClick={() => {
                setInputType('upload');
                setErrors(prev => ({ ...prev, content: undefined }));
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${inputType === 'upload' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Upload Resume/Skills
            </button>
            <button
              onClick={() => {
                setInputType('diagnostic');
                setErrors(prev => ({ ...prev, content: undefined }));
              }}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${inputType === 'diagnostic' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Diagnostic Assessment
            </button>
          </div>

          {inputType === 'upload' ? (
            <div className={`border-2 border-dashed rounded-2xl p-10 text-center transition-colors cursor-pointer relative ${
              errors.content 
                ? 'border-red-400 bg-red-50/30' 
                : 'border-slate-300 hover:border-indigo-400'
            }`}>
              <input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileUpload}
                accept=".txt,.md,.doc,.docx,.pdf"
              />
              <div className="space-y-3">
                <div className={`mx-auto h-12 w-12 flex items-center justify-center rounded-full ${errors.content ? 'bg-red-100 text-red-500' : 'bg-indigo-50 text-indigo-600'}`}>
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div className="text-slate-600">
                  <span className="font-bold text-indigo-600">Click to upload</span> or drag and drop
                </div>
                <p className="text-xs text-slate-500">Resume, Syllabus, or Skills text file</p>
              </div>
              {fileContent && !errors.content && (
                <div className="mt-4 p-2.5 bg-green-50 text-green-700 text-xs font-semibold rounded-lg border border-green-100 flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  File uploaded successfully
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {QUESTIONS.map((q) => (
                <div key={q.id}>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">{q.label}</label>
                  <input
                    type="text"
                    placeholder={q.placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
                    value={diagnosticAnswers[q.id] || ''}
                    onChange={(e) => handleDiagnosticChange(q.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          )}
          
          {errors.content && (
            <p className="mt-3 text-sm text-red-600 flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.content}
            </p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className={`w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 mt-4 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing Potential...</span>
            </>
          ) : (
            <span>Generate Career Path</span>
          )}
        </button>
      </div>
    </div>
  );
};
