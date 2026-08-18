import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { ROAST_PROMPT } from "@/lib/prompts";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as File;

    if (!image) {
      return NextResponse.json({ success: false, error: "No image provided" }, { status: 400 });
    }

    // Initialize Google Gen AI
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    // Convert file to base64
    const bytes = await image.arrayBuffer();
    const base64Data = Buffer.from(bytes).toString("base64");

    // Prepare request data
    const contents = [
      { role: "user", parts: [
        { text: "Roast this photo based on your instructions." },
        {
          inlineData: {
            data: base64Data,
            mimeType: image.type,
          }
        }
      ]}
    ];

    const config = {
      systemInstruction: ROAST_PROMPT,
      temperature: 0.8,
    };

    let responseText = "";

    try {
      // Call Gemini API with primary model
      const response = await ai.models.generateContent({
        model: "gemma-4-31b-it", 
        contents,
        config
      });
      responseText = response.text || "";
    } catch (primaryError) {
      console.warn("Primary model failed, falling back to gemini-1.5-flash:", primaryError);
      
      // Fallback to secondary model
      const fallbackResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash", 
        contents,
        config
      });
      responseText = fallbackResponse.text || "";
    }

    return NextResponse.json({
      success: true,
      result: responseText,
    });
  } catch (error) {
    console.error("Error generating roast:", error);
    return NextResponse.json(
      { success: false, error: "Failed to generate roast" },
      { status: 500 }
    );
  }
}
