import { GoogleGenerativeAI } from "@google/generative-ai";

// Standard practice for this environment: access GEMINI_API_KEY from process.env
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const brainstormProjectFeatures = async (projectName: string, description: string) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
      Anda adalah seorang Senior Product Manager dan Scrum Master. 
      Tanggung jawab Anda adalah membantu merinci fitur untuk proyek baru.
      
      Nama Proyek: ${projectName}
      Deskripsi: ${description}
      
      Tugas:
      1. Rincikan 5-7 fitur utama yang esensial untuk MVP (Minimum Viable Product).
      2. Untuk setiap fitur, berikan judul singkat dan deskripsi teknis singkat (1 kalimat).
      3. Format output harus JSON valid dengan struktur: { "features": [{ "title": "...", "description": "..." }] }
      
      Gunakan bahasa Indonesia yang profesional namun modern.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    // Clean JSON from markdown if present
    const cleanJson = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Brainstorming Error:", error);
    throw error;
  }
};
