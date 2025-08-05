import { GoogleGenAI, Type } from "@google/genai";
import { Defect, Severity, DefectType, BoundingBox } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dataUrlToBlob = (dataUrl: string): {mimeType: string, data: string} => {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const base64Data = parts[1];
    return { mimeType, data: base64Data };
};

const defectDetectionSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        defectType: {
          type: Type.STRING,
          enum: Object.values(DefectType),
          description: "The type of defect found.",
        },
        severity: {
          type: Type.STRING,
          enum: Object.values(Severity),
          description: "The severity of the defect, classified as Minor, Major, or Critical.",
        },
        confidence: {
          type: Type.NUMBER,
          description: "The confidence score of the detection, from 0.0 to 1.0.",
        },
        description: {
            type: Type.STRING,
            description: "A brief, one-sentence summary of the specific defect's appearance and location.",
        },
        boundingBox: {
          type: Type.OBJECT,
          description: "A normalized bounding box around the detected defect.",
          properties: {
            x: { type: Type.NUMBER, description: "Normalized X coordinate (from left, 0-1) of the top-left corner." },
            y: { type: Type.NUMBER, description: "Normalized Y coordinate (from top, 0-1) of the top-left corner." },
            width: { type: Type.NUMBER, description: "Normalized width (0-1) of the box." },
            height: { type: Type.NUMBER, description: "Normalized height (0-1) of the box." },
          },
          required: ["x", "y", "width", "height"],
        },
        affectedAreaPercentage: {
            type: Type.NUMBER,
            description: "An estimated percentage (0-100) of the specific component or trace that is affected by the defect.",
        },
      },
      required: ["defectType", "severity", "confidence", "description", "boundingBox"],
    },
};

const PROMPT = `
You are VisionGuard AI, a specialized computer vision model for general manufacturing defect detection.
Your task is to analyze the provided image of a product and identify any manufacturing defects.

Follow these instructions carefully:
1.  Examine the image for any of the following defects: ${Object.values(DefectType).join(', ')}.
2.  For each defect you find, create a JSON object that includes:
    - 'defectType': The type of defect found.
    - 'severity': The severity of the defect, based on this classification:
        - Critical: Hole, Missing Part, Warping
        - Major: Crack, Dent, Misalignment
        - Minor: Scratch, Discoloration, Smudge/Residue
    - 'confidence': A confidence score between 0.0 and 1.0.
    - 'description': A brief, one-sentence summary of the specific defect's appearance and location. (e.g., "A deep scratch is visible on the lower-right quadrant.")
    - 'boundingBox': A normalized bounding box with x, y, width, and height values between 0.0 and 1.0. 'x' and 'y' represent the top-left corner of the box.
    - 'affectedAreaPercentage': An optional estimate of what percentage of the component/area within the bounding box is affected.
3.  Return your findings as a JSON array of these objects.
4.  If no defects are found, return an empty JSON array: [].
`;

export const detectDefectsInImage = async (imageSrc: string): Promise<Defect[]> => {
    try {
        const { mimeType, data } = dataUrlToBlob(imageSrc);

        const imagePart = {
            inlineData: {
                mimeType,
                data,
            },
        };

        const textPart = { text: PROMPT };

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: { parts: [textPart, imagePart] },
            config: {
                responseMimeType: "application/json",
                responseSchema: defectDetectionSchema,
            },
        });

        const jsonText = response.text.trim();
        if (!jsonText) {
            return [];
        }

        const parsedJson = JSON.parse(jsonText);
        
        // Basic validation
        if (!Array.isArray(parsedJson)) {
            throw new Error("API did not return a valid array of defects.");
        }

        return parsedJson as Defect[];

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        if (error instanceof Error && error.message.includes("SAFETY")) {
             throw new Error("Image analysis was blocked due to safety settings. Please try a different image.");
        }
        throw new Error("Failed to analyze image with AI. The model may have returned an invalid response.");
    }
};