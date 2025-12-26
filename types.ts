
export enum ProficiencyLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
  EXPERT = 'Expert',
  MISSING = 'Missing'
}

export interface Skill {
  name: string;
  category: string;
  proficiency: ProficiencyLevel;
  confidence: number;
}

export interface SkillGap {
  skillName: string;
  currentLevel: ProficiencyLevel;
  targetLevel: ProficiencyLevel;
  priority: 'High' | 'Medium' | 'Low';
  reasoning: string;
}

export interface LearningStep {
  title: string;
  description: string;
  prerequisites: string[];
  estimatedTime: string;
  xpReward: number;
  resources: {
    title: string;
    url: string;
    type: 'Course' | 'Documentation' | 'Article' | 'Video';
    provider?: 'freeCodeCamp' | 'Coursera' | 'YouTube' | 'Udemy' | 'Other';
  }[];
}

export interface AnalysisResult {
  id: string; // Added ID for tracking
  date: string; // Added date for history
  extractedSkills: Skill[];
  targetRole: string;
  gaps: SkillGap[];
  learningPath: LearningStep[];
  overallSummary: string;
}

export interface QuestionnaireAnswer {
  question: string;
  answer: string;
}

export interface PlatformConnection {
  id: string;
  name: string;
  connected: boolean;
  lastSync?: string;
}

export interface SavedAnalysis extends AnalysisResult {
  completedStepIndices: number[];
  syncedStepIndices: number[];
}
