import { GoogleGenerativeAI } from "@google/generative-ai";
import { scrapeContentFromUrl } from "../utils/utilFunctions.js";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", generationConfig: {
    responseMimeType: "application/json"
  } });

export const generateSEO = async (content, keywords, tone) => {
  const prompt = `
You are an SEO expert.

Generate SEO meta tags based on the following content.
Rules:
- Meta title max 60 characters
- Meta description max 160 characters
- Avoid keyword stuffing
- Tone: ${tone}

Target keywords: ${keywords.join(", ")}

Content:
${content}

Return ONLY valid JSON with keys:
metaTitle, metaDescription, keywords, og, twitter
`;
const result = await model.generateContent(prompt);
  const response = result.response.text();

  try {
    return JSON.parse(response);
  } catch (err) {
    throw new Error("AI response parsing failed");
  }

};

export const generateSEOFromUrl = async (url, keywords, tone) => {
    const data = await scrapeContentFromUrl(url);
    const prompt = `
You are an advanced SEO expert.

Analyze the following webpage data and:
1. Improve meta title (max 60 characters)
2. Improve meta description (max 160 characters)
3. Suggest 5 high-value keywords
4. Identify SEO issues
5. Give a score out of 100
6. Tone: ${tone}

Page Data:
Title: ${data.title}
Meta Description: ${data.metaDescription}
H1: ${data.h1}
H2: ${data.h2.join(", ")}

Content:
${data.content.slice(0, 3000)}

Return ONLY valid JSON.
`;
const result = await model.generateContent(prompt);
  const response = result.response.text();

  try {
    return JSON.parse(response);
  } catch (err) {
    throw new Error("AI response parsing failed");
  }

}