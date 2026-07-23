import { GoogleGenerativeAI } from "@google/generative-ai";

export interface ParsedResume {
  skills: string[];
  experience: any[];
  education: any[];
  projects: any[];
}

export class GeminiParserService {
  private model;

  constructor() {
    const genAI = new GoogleGenerativeAI(
      process.env.GEMINI_API_KEY!
    );

    this.model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });
  }

  async parseResume(text: string): Promise<ParsedResume> {
    const prompt = `
You are an expert ATS Resume Parser.

Extract the following information from the resume.

Return ONLY valid JSON.

{
  "skills": [],
  "experience": [],
  "education": [],
  "projects": []
}

Resume:

${text}
`;

    const result = await this.model.generateContent(prompt);

    const response = result.response.text();

    const cleaned = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleaned);
  }
}