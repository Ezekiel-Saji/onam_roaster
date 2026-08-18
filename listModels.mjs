import { GoogleGenAI } from "@google/genai";
import fs from "fs";

// Read API key from .env.local
const envContent = fs.readFileSync(".env.local", "utf-8");
const apiKeyMatch = envContent.match(/GEMINI_API_KEY=(.*)/);
const apiKey = apiKeyMatch ? apiKeyMatch[1].trim() : process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("No GEMINI_API_KEY found in .env.local");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

async function listModels() {
  try {
    const modelsResponse = await ai.models.list();
    console.log("Available models:");
    for await (const model of modelsResponse) {
      console.log(`- ${model.name} (${model.displayName || 'No display name'})`);
    }
  } catch (error) {
    console.error("Error fetching models:", error);
  }
}

listModels();
