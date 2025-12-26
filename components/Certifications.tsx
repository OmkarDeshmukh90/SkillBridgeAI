
import React, { useState } from 'react';

interface Certification {
  id: string;
  title: string;
  provider: string;
  category: 'Software' | 'Cloud' | 'Cybersecurity' | 'Data' | 'Management' | 'Web Dev' | 'Enterprise';
  description: string;
  url: string;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  targetCompany?: string; // Optional field for company-specific tracks
}

const INDUSTRY_CERTS: Certification[] = [
  {
    id: 'fcc-js',
    title: 'JavaScript Algorithms & Data Structures',
    provider: 'freeCodeCamp',
    category: 'Web Dev',
    description: 'Learn the fundamentals of JavaScript, including basic algorithms, OOP, and functional programming.',
    url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
    estimatedTime: '300 hours',
    difficulty: 'Intermediate'
  },
  {
    id: 'google-it-support',
    title: 'Google IT Support Professional',
    provider: 'Google (via Coursera)',
    category: 'Software',
    description: 'Master the fundamentals of IT support including troubleshooting, customer service, and networking.',
    url: 'https://www.coursera.org/professional-certificates/google-it-support',
    estimatedTime: '3-6 months',
    difficulty: 'Beginner'
  },
  {
    id: 'ms-azure-fund',
    title: 'Azure Fundamentals (AZ-900)',
    provider: 'Microsoft',
    category: 'Cloud',
    description: 'Understand cloud concepts, Azure services, security, privacy, compliance, and trust.',
    url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/',
    estimatedTime: '24 hours',
    difficulty: 'Beginner'
  },
  {
    id: 'aws-cloud-practitioner',
    title: 'AWS Certified Cloud Practitioner',
    provider: 'Amazon Web Services',
    category: 'Cloud',
    description: 'Validation of overall understanding of the AWS Cloud platform, covering security, architecture, and pricing.',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    estimatedTime: '20-30 hours',
    difficulty: 'Beginner'
  }
];

const COMPANY_TRACKS: Certification[] = [
  {
    id: 'bristlecone-sap',
    title: 'SAP Certified Associate - S/4HANA Sales',
    provider: 'SAP Learning',
    category: 'Enterprise',
    description: 'Highly recommended for roles at Bristlecone and other supply chain consultancies. Covers core business processes.',
    url: 'https://learning.sap.com/',
    estimatedTime: '80 hours',
    difficulty: 'Intermediate',
    targetCompany: 'Bristlecone'
  },
  {
    id: 'accenture-salesforce',
    title: 'Salesforce Platform Developer I',
    provider: 'Trailhead',
    category: 'Software',
    description: 'A critical requirement for developers joining Accenture\'s cloud transformation teams.',
    url: 'https://trailhead.salesforce.com/',
    estimatedTime: '60 hours',
    difficulty: 'Intermediate',
    targetCompany: 'Accenture'
  },
  {
    id: 'deloitte-gcp',
    title: 'Professional Data Engineer',
    provider: 'Google Cloud',
    category: 'Data',
    description: 'Preferred certification for Deloitte\'s AI & Data Engineering practices.',
    url: 'https://cloud.google.com/learn/certification/data-engineer',
    estimatedTime: '100+ hours',
    difficulty: 'Advanced',
    targetCompany: 'Deloitte'
  },
  {
    id: 'capgemini-aws',
    title: 'AWS Solutions Architect - Associate',
    provider: 'AWS Training',
    category: 'Cloud',
    description: 'Foundational requirement for cloud architects at Capgemini and major IT partners.',
    url: 'https://aws.amazon.com/training/',
    estimatedTime: '40 hours',
    difficulty: 'Intermediate',
    targetCompany: 'Capgemini'
  }
];

export const Certifications: React.FC = () => {
  const [tab, setTab] = useState<'industry' | 'company'>('industry');
  const [filter, setFilter] = useState<string>('All');
  
  const categories = ['All', 'Software', 'Cloud', 'Cybersecurity', 'Data', 'Management', 'Web Dev', 'Enterprise'];

  const currentList = tab === 'industry' ? INDUSTRY_CERTS : COMPANY_TRACKS;
  const filteredCerts = filter === 'All' 
    ? currentList 
    : currentList.filter(c => c.category === filter);

  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-amber-100 text-amber-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Certification Hub</h1>
          <p className="text-slate-500 mt-2 text-lg">
            Whether you want industry-standard credentials or specific tracks required by top employers, we've got you covered.
          </p>
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-2xl">
          <button
            onClick={() => { setTab('industry'); setFilter('All'); }}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'industry' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Industry Standards
          </button>
          <button
            onClick={() => { setTab('company'); setFilter('All'); }}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${tab === 'company' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Company Tracks
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
              filter === cat 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-105' 
                : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {tab === 'company' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start space-x-4 mb-8">
          <div className="bg-amber-100 p-2 rounded-lg text-amber-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h4 className="text-amber-900 font-bold">Targeted Company Tracks</h4>
            <p className="text-amber-700 text-sm mt-1">
              Many tech giants and consultancies require specific platform certifications. Completing these increases your shortlisting probability by up to 80% for these firms.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert) => (
          <div 
            key={cert.id}
            className="group bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-300 transition-all flex flex-col"
          >
            <div className="p-8 flex-grow">
              <div className="flex justify-between items-start mb-6">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${getDifficultyStyles(cert.difficulty)}`}>
                  {cert.difficulty}
                </span>
                {cert.targetCompany ? (
                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100 uppercase tracking-widest">
                    For {cert.targetCompany}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 uppercase tracking-tighter">
                    {cert.category}
                  </span>
                )}
              </div>
              
              <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight mb-3">
                {cert.title}
              </h3>
              
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-slate-100 rounded-md flex items-center justify-center text-slate-500 font-black text-[10px]">
                  {cert.provider.charAt(0)}
                </div>
                <span className="text-xs font-bold text-slate-600">{cert.provider}</span>
              </div>
              
              <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3">
                {cert.description}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-50">
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Duration</div>
                  <div className="text-xs font-bold text-slate-800">{cert.estimatedTime}</div>
                </div>
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-xs font-bold text-green-600 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>
                    Available
                  </div>
                </div>
              </div>
            </div>
            
            <a 
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full py-4 text-center transition-all font-bold text-sm border-t ${
                cert.targetCompany 
                  ? 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-600 hover:text-white' 
                  : 'bg-slate-50 text-slate-700 border-slate-100 hover:bg-indigo-600 hover:text-white'
              }`}
            >
              {cert.targetCompany ? `Get Hired at ${cert.targetCompany} →` : 'Start Free Certification →'}
            </a>
          </div>
        ))}
      </div>

      {filteredCerts.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-slate-500 font-medium italic">No certifications match your current filter.</p>
        </div>
      )}

      <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-block px-4 py-1.5 bg-indigo-500/20 text-indigo-400 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6 border border-indigo-500/30">
            Company Partners
          </div>
          <h2 className="text-4xl font-black mb-6 leading-tight">Apply with Confidence</h2>
          <p className="text-slate-400 text-lg mb-8 leading-relaxed">
            Don't just apply blindly. Our AI identifies which certifications are "Soft-Requirements" for companies like Bristlecone, Accenture, and more based on recent job posting trends.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-sm hover:bg-indigo-500 hover:text-white transition-all flex items-center space-x-3 shadow-xl active:scale-95"
          >
            <span>Analyze My Profile</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
        
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>
    </div>
  );
};
