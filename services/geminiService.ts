
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ProficiencyLevel } from "../types";

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    extractedSkills: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          proficiency: { 
            type: Type.STRING,
            description: "Must be one of: Beginner, Intermediate, Advanced, Expert, Missing"
          },
          confidence: { type: Type.NUMBER }
        },
        required: ["name", "category", "proficiency"]
      }
    },
    targetRole: { type: Type.STRING },
    gaps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          skillName: { type: Type.STRING },
          currentLevel: { type: Type.STRING },
          targetLevel: { type: Type.STRING },
          priority: { 
            type: Type.STRING,
            description: "Must be one of: High, Medium, Low"
          },
          reasoning: { type: Type.STRING }
        },
        required: ["skillName", "currentLevel", "targetLevel", "priority", "reasoning"]
      }
    },
    learningPath: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          prerequisites: { type: Type.ARRAY, items: { type: Type.STRING } },
          estimatedTime: { type: Type.STRING },
          xpReward: { 
            type: Type.NUMBER, 
            description: "A value between 100 and 1000 representing the difficulty/value of this learning phase."
          },
          resources: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                url: { type: Type.STRING },
                type: { type: Type.STRING, description: "Must be one of: Course, Documentation, Article, Video" }
              }
            }
          }
        },
        required: ["title", "description", "prerequisites", "estimatedTime", "xpReward", "resources"]
      }
    },
    overallSummary: { type: Type.STRING }
  },
  required: ["extractedSkills", "targetRole", "gaps", "learningPath", "overallSummary"]
};

export async function analyzeSkills(
  input: string,
  targetRole: string,
  inputType: 'resume' | 'questionnaire'
): Promise<AnalysisResult> {
  const prompt = `
    Analyze the following user data to determine their current skills and compare them against the target role of "${targetRole}".
    
    Data Type: ${inputType}
    Input Content:
    ${input}

    Tasks:
    1. Extract specific technical and soft skills.
    2. Categorize them (e.g., Languages, Frameworks, Tools, Soft Skills).
    3. Identify gaps relative to a standard senior-level professional in the target role.
    4. Provide a structured learning path with clear explanations of WHY certain skills should be learned before others.
    5. Assign an 'xpReward' (100-1000) for each learning phase.
    6. Include high-quality, realistic resource names and URLs. 
       CRITICAL: For each phase, you MUST include at least one resource from freeCodeCamp (freecodecamp.org) or Coursera (coursera.org).
       These URLs allow our system to automatically sync progress. Ensure URLs are real and direct.
    
    Ensure all levels match the ProficiencyLevel enum: Beginner, Intermediate, Advanced, Expert, or Missing.
  `;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA,
    }
  });

  try {
    const jsonStr = response.text;
    if (!jsonStr) {
      throw new Error("Empty response from AI");
    }
    const data = JSON.parse(jsonStr.trim());
    return data as AnalysisResult;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Invalid response format from AI");
  }
}
