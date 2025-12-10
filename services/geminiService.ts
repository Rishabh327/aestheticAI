import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PageLayout, PaperType, ElementType, FontFamily } from "../types";

const apiKey = process.env.API_KEY;

// Define the response schema using the SDK's types
const layoutSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    topic: { type: Type.STRING, description: "The topic of the assignment or note page." },
    paperType: { 
      type: Type.STRING, 
      enum: Object.values(PaperType),
      description: "The background style of the paper." 
    },
    paperColor: { type: Type.STRING, description: "Hex code for paper background color (e.g., #FFFFFF, #FFFDF5)." },
    borderDesign: {
        type: Type.OBJECT,
        nullable: true,
        properties: {
            hasBorder: { type: Type.BOOLEAN },
            style: { type: Type.STRING, enum: ['solid', 'dashed', 'dotted', 'double', 'hand-drawn'] },
            color: { type: Type.STRING, description: "Hex code for the border, matching one of the user's pens." },
            thickness: { type: Type.STRING, enum: ['thin', 'medium', 'thick'] }
        },
        required: ["hasBorder", "style", "color", "thickness"]
    },
    summary: { type: Type.STRING, description: "A brief explanation of how the user's pens and content were organized." },
    elements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING, description: "Unique ID for the element." },
          type: { 
            type: Type.STRING, 
            enum: Object.values(ElementType),
            description: "The type of content block."
          },
          content: { type: Type.STRING, description: "The actual text content to display. If the user provided content, this MUST be a formatted excerpt/summary of that content. If no content provided, use a placeholder." },
          textColor: { type: Type.STRING, description: "Hex code matching one of the user's available pens." },
          highlighterColor: { type: Type.STRING, description: "Hex code matching a highlighter if available, else null.", nullable: true },
          backgroundColor: { type: Type.STRING, description: "Hex code for box background if needed.", nullable: true },
          fontFamily: { 
            type: Type.STRING, 
            enum: Object.values(FontFamily),
            description: "The font style to use."
          },
          fontSize: { type: Type.NUMBER, description: "Relative size scale from 1 (small) to 5 (huge)." },
          alignment: { type: Type.STRING, enum: ["left", "center", "right"] },
          rotation: { type: Type.NUMBER, description: "Rotation in degrees (-15 to 15).", nullable: true }
        },
        required: ["id", "type", "content", "textColor", "fontFamily", "fontSize", "alignment"]
      }
    }
  },
  required: ["topic", "paperType", "paperColor", "elements", "summary"]
};

export const generatePageLayout = async (topic: string, pens: string, content: string, wantsBorder: boolean): Promise<PageLayout> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are an expert aesthetic note-taking consultant and formatter.
    
    YOUR GOAL:
    Take the user's input (Topic, Pens, and optionally Content) and design a beautiful handwritten page layout.

    INPUTS:
    1. Topic: ${topic}
    2. Available Pens: ${pens}
    3. Source Content: ${content ? content.substring(0, 5000) : "No source content provided."}
    4. Decorative Border Requested: ${wantsBorder ? "YES" : "NO"}

    RULES:
    1. **Strict Color Matching**: Use ONLY hex codes that approximate the colors of the pens provided in the "Available Pens" list. 
    2. **Content Strategy**:
       - **IF Source Content IS provided**: You MUST parse this content and distribute it across the page elements. Do not just copy-paste one big block. Break it down into an aesthetic structure.
         - The 'content' field in the JSON must contain the ACTUAL formatted text.
       - **IF Source Content IS NOT provided**: Use structural placeholders.
    3. **Border Design**:
       - IF "Decorative Border Requested" is YES: You MUST include a 'borderDesign' object. Choose a style and color from the user's pens that frames the page nicely. 'hand-drawn' style is often best for studygrams.
       - IF "Decorative Border Requested" is NO: Do NOT include a 'borderDesign' object or set hasBorder to false.
    4. **Visual Hierarchy**: Use the specific pens to create hierarchy.
    5. **Aesthetic Layout**: Organize it beautifully.

    OUTPUT:
    A JSON object representing the visual layout.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Design a template for "${topic}" using these pens: ${pens}. ${content ? "Here is the content to format: " + content : ""} ${wantsBorder ? "I want a decorative border." : ""}`,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: layoutSchema,
        temperature: 1.0,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from AI.");
    }

    return JSON.parse(text) as PageLayout;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};