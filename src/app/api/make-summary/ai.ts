import { GoogleGenerativeAI } from "@google/generative-ai";

const genAi = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model_name = "gemini-2.5-flash";
const model = genAi.getGenerativeModel({
  model: model_name,
});
export async function generateSummary(text: string) {
  if (!process.env.GEMINI_API_KEY) {
    console.error("GEMINI_API_KEY is not set");
    throw new Error("Gemini API key is not configured");
  }

  if (!text || text.trim().length === 0) {
    throw new Error("No text provided for summarization");
  }

  try {
    const response = await model.generateContent(`
    You are a professional PDF text summarizer. Your job is to go through the below attached PDF text and summarize the whole content.
    
    PDF text: ${text}
    
    CRITICAL: You must return ONLY a valid JSON object with no additional text, explanations, or markdown formatting.
    
    Required JSON structure:
    {
      "name": "Generated name for this summary",
      "description": "A two-line description of the content",
      "content": "Complete summary in markdown format"
    }
    
    Return only the JSON object, nothing else.
  `);

    const responseText = response.response.text().trim();
    let cleanJson = responseText;
    if (cleanJson.startsWith("```json")) {
      cleanJson = cleanJson.replace(/^```json\s*/, "").replace(/\s*```$/, "");
    } else if (cleanJson.startsWith("```")) {
      cleanJson = cleanJson.replace(/^```\s*/, "").replace(/\s*```$/, "");
    }

    const startIndex = cleanJson.indexOf("{");
    const lastIndex = cleanJson.lastIndexOf("}");

    if (startIndex !== -1 && lastIndex !== -1 && lastIndex > startIndex) {
      cleanJson = cleanJson.substring(startIndex, lastIndex + 1);
    }

    const parsed = JSON.parse(cleanJson);
    
    // Ensure all required fields exist
    if (!parsed.content) {
      console.warn("Missing content field in AI response, using description as fallback");
      parsed.content = parsed.description || "No content available";
    }
    if (!parsed.name) {
      parsed.name = "Summary";
    }
    if (!parsed.description) {
      parsed.description = "Summary description";
    }

    return parsed;
  } catch (error: any) {
    console.error("Error generating summary:", error);
    if (error.response) {
      console.error("Gemini API error:", error.response);
    }
    if (error.message?.includes("JSON")) {
      console.error("JSON parsing error - Response text may be logged above");
    }
    return {
      name: "Summary",
      description: "Unable to generate summary",
      content: "There was an error generating the summary. Please try again.",
    };
  }
}
