import { GoogleGenAI, Modality } from "@google/genai";

const getAi = () => new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const generateTimeTravelImage = async (
  userImageBase64: string,
  prompt: string
): Promise<string> => {
  const ai = getAi();
  const userImagePart = {
    inlineData: {
      data: userImageBase64,
      mimeType: "image/jpeg",
    },
  };
  const textPart = { text: prompt };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [userImagePart, textPart] },
    config: { responseModalities: [Modality.IMAGE] },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return part.inlineData.data;
    }
  }
  throw new Error("No image generated from the API.");
};

export const editImage = async (
  imageBase64: string,
  prompt: string
): Promise<string> => {
    const ai = getAi();
    const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType: 'image/png',
        },
    };
    const textPart = { text: prompt };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts: [imagePart, textPart] },
        config: { responseModalities: [Modality.IMAGE] },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return part.inlineData.data;
        }
      }
    throw new Error("No image generated from the API.");
};

export const analyzeImage = async (imageBase64: string): Promise<string> => {
    const ai = getAi();
    const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType: 'image/jpeg',
        },
    };
    const textPart = { text: "Describe this image in detail, paying attention to the people, setting, objects, and any potential historical or cultural context." };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
    });

    return response.text;
};