import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This is a fallback for development. In a real environment, the key should be set.
  console.warn("API_KEY environment variable is not set.");
}

export async function editImageWithGemini(
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
    if (imagePart && imagePart.inlineData) {
      return imagePart.inlineData.data;
    } else {
      throw new Error("API وێنەی نەگەڕاندەوە. تکایە نووسینێکی تر تاقی بکەرەوە.");
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("دروستکردنی وێنەکە سەرکەوتوو نەبوو. ڕەنگە مۆدێلەکە داواکارییەکەی ڕەتکردبێتەوە.");
  }
}