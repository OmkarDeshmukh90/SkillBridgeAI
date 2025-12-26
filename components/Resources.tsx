
import React, { useState } from 'react';

interface ResourceItem {
  id: string;
  title: string;
  description: string;
  url: string;
  // Added 'Video' to the allowed types to match actual data in CURATED_RESOURCES
  type: 'Course' | 'Certification' | 'Docs' | 'Tool' | 'Community' | 'Video';
  platform: string;
  category: 'Frontend' | 'Backend' | 'Data Science' | 'Cloud' | 'General' | 'Mobile' | 'AI/ML' | 'Cybersecurity' | 'Design' | 'DevOps';
  isFree: boolean;
}

const CURATED_RESOURCES: ResourceItem[] = [
  // Existing
  {
    id: 'fcc-responsive',
    title: 'Responsive Web Design',
    description: 'Learn the fundamentals of web design through HTML and CSS, with hundreds of hands-on challenges.',
    url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/',
    type: 'Certification',
    platform: 'freeCodeCamp',
    category: 'Frontend',
    isFree: true
  },
  {
    id: 'coursera-fin-aid',
    title: 'Coursera Financial Aid Hub',
    description: 'Almost every course on Coursera offers financial aid for those who cannot afford the certification fee.',
    url: 'https://www.coursera.org/financial-aid',
    type: 'Tool',
    platform: 'Coursera',
    category: 'General',
    isFree: true
  },
  {
    id: 'mdn-docs',
    title: 'MDN Web Docs',
    description: 'The gold standard documentation for everything web development. Comprehensive and always updated.',
    url: 'https://developer.mozilla.org/',
    type: 'Docs',
    platform: 'Mozilla',
    category: 'General',
    isFree: true
  },
  // New: AI / ML
  {
    id: 'fast-ai',
    title: 'Practical Deep Learning',
    description: 'A free course for people with some coding experience who want to learn how to apply deep learning and AI.',
    url: 'https://www.fast.ai/',
    type: 'Course',
    platform: 'fast.ai',
    category: 'AI/ML',
    isFree: true
  },
  {
    id: 'kaggle-learn',
    title: 'Kaggle Micro-Courses',
    description: 'Rapid, hands-on courses covering Python, SQL, Machine Learning, and Data Visualization.',
    url: 'https://www.kaggle.com/learn',
    type: 'Course',
    platform: 'Kaggle',
    category: 'Data Science',
    isFree: true
  },
  // New: Mobile
  {
    id: 'flutter-docs',
    title: 'Flutter Journey',
    description: 'The official starting point for building beautiful, natively compiled applications for mobile, web, and desktop.',
    url: 'https://docs.flutter.dev/get-started/learn-more',
    type: 'Docs',
    platform: 'Google',
    category: 'Mobile',
    isFree: true
  },
  {
    id: 'react-native-express',
    title: 'React Native Express',
    description: 'An all-in-one guide to learning React Native, from the basics of React to advanced mobile patterns.',
    url: 'http://www.reactnativeexpress.com/',
    type: 'Docs',
    platform: 'Community',
    category: 'Mobile',
    isFree: true
  },
  // New: Cybersecurity
  {
    id: 'tryhackme',
    title: 'TryHackMe Pre-Security',
    description: 'Interactive lessons on networking, operating systems, and web security. Perfect for beginners.',
    url: 'https://tryhackme.com/path/outline/presecurity',
    type: 'Course',
    platform: 'TryHackMe',
    category: 'Cybersecurity',
    isFree: true
  },
  {
    id: 'owasp-top-10',
    title: 'OWASP Top 10 Guide',
    description: 'The definitive standard for web application security. Essential reading for any backend developer.',
    url: 'https://owasp.org/www-project-top-ten/',
    type: 'Docs',
    platform: 'OWASP',
    category: 'Cybersecurity',
    isFree: true
  },
  // New: DevOps & Cloud
  {
    id: 'linux-journey',
    title: 'Linux Journey',
    description: 'The easiest way to learn Linux. Covers the command line, permissions, processes, and networking.',
    url: 'https://linuxjourney.com/',
    type: 'Course',
    platform: 'Community',
    category: 'DevOps',
    isFree: true
  },
  {
    id: 'aws-educate',
    title: 'AWS Skill Builder',
    description: 'Free digital training from AWS experts to help you build in-demand cloud skills.',
    url: 'https://explore.skillbuilder.aws/learn',
    type: 'Certification',
    platform: 'Amazon',
    category: 'Cloud',
    isFree: true
  },
  // New: UI/UX Design
  {
    id: 'figma-learn',
    title: 'Figma for Beginners',
    description: 'Everything you need to know about designing in Figma, from typography to auto-layout.',
    url: 'https://help.figma.com/hc/en-us/articles/4406776568343-Figma-for-beginners',
    type: 'Course',
    platform: 'Figma',
    category: 'Design',
    isFree: true
  },
  {
    id: 'laws-of-ux',
    title: 'Laws of UX',
    description: 'A collection of best practices that designers can consider when building user interfaces.',
    url: 'https://lawsofux.com/',
    type: 'Tool',
    platform: 'Jon Yablonski',
    category: 'Design',
    isFree: true
  },
  // New: Career & General
  {
    id: 'neetcode',
    title: 'NeetCode IO',
    description: 'The best resource for mastering Data Structures and Algorithms with clean visual explanations.',
    url: 'https://neetcode.io/',
    type: 'Tool',
    platform: 'NeetCode',
    category: 'Backend',
    isFree: true
  },
  {
    id: 'roadmap-sh',
    title: 'Roadmap.sh',
    description: 'Interactive career roadmaps for every tech stack imaginable. Visualize your growth clearly.',
    url: 'https://roadmap.sh',
    type: 'Community',
    platform: 'Roadmap.sh',
    category: 'General',
    isFree: true
  },
  {
    id: 'fireship',
    title: 'Fireship 100s',
    description: 'High-intensity dev news and 100-second introductions to complex tech concepts.',
    url: 'https://www.youtube.com/c/Fireship',
    type: 'Video',
    platform: 'YouTube',
    category: 'General',
    isFree: true
  }
];

export const Resources: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  
  const categories = [
    'All', 'Frontend', 'Backend', 'Mobile', 
    'AI/ML', 'Data Science', 'Cybersecurity', 
    'Cloud', 'DevOps', 'Design', 'General'
  ];
  
  const filteredResources = filter === 'All' 
    ? CURATED_RESOURCES 
    : CURATED_RESOURCES.filter(r => r.category === filter);

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Frontend': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Backend': return 'bg-green-50 text-green-600 border-green-100';
      case 'AI/ML': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Mobile': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Cybersecurity': return 'bg-slate-900 text-white border-slate-800';
      case 'Design': return 'bg-orange-50 text-orange-600 border-orange-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Expert-Curated Learning Hub</h1>
        <p className="text-slate-500 mt-2 text-lg">
          Hand-picked platforms, documentation, and free certifications to help you bridge your skill gaps faster.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              filter === cat 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                : 'bg-white text-slate-500 border-slate-200 hover:border-indigo-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredResources.map((res) => (
          <a 
            key={res.id}
            href={res.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-400 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col h-full"
          >
            <div className="flex justify-between items-start mb-3">
              <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${getCategoryColor(res.category)}`}>
                {res.category}
              </span>
              <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded">
                {res.type}
              </span>
            </div>
            
            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-2">
              {res.title}
            </h3>
            
            <p className="text-slate-500 text-xs leading-relaxed flex-grow line-clamp-3">
              {res.description}
            </p>
            
            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400">
              <span className="uppercase tracking-widest">{res.platform}</span>
              <div className="flex items-center text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>View</span>
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="py-20 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-slate-500 font-medium">No resources found in this category yet.</p>
        </div>
      )}

      <div className="bg-gradient-to-br from-indigo-600 to-purple-800 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden mt-12">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-bold mb-3">Custom Roadmap Request?</h2>
          <p className="text-indigo-100 mb-6 leading-relaxed text-sm">
            Can't find exactly what you need? Use our AI analyzer on the home page to scan documentation for specific libraries, obscure frameworks, or niche certifications relevant to your unique goals.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold transition-all active:scale-95 shadow-lg"
          >
            Analyze My Profile
          </button>
        </div>
        <div className="absolute right-[-40px] top-[-40px] opacity-10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 16h2v2h-2zm0-7h2v5h-2z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
