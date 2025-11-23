import { GoogleGenAI } from "@google/genai";
import { DashboardStats } from "../types";

// This function simulates analyzing the leave data to provide executive summary
export const analyzeLeaveStats = async (stats: DashboardStats): Promise<string> => {
  // In a real production environment, this key would come from a secure backend proxy
  // or be injected via environment variables.
  // For this demo, we assume process.env.API_KEY is available or handle the absence gracefully.
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("API Key not found. Returning mock analysis.");
    return "ระบบ AI ไม่พร้อมใช้งาน (ไม่พบ API Key) - กรุณาตรวจสอบการตั้งค่า";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const model = 'gemini-2.5-flash';

    const prompt = `
      คุณคือผู้ช่วยฝ่ายบริหารงานบุคคลของโรงเรียนประจักษ์ศิลปาคม
      วิเคราะห์ข้อมูลสถิติการลาต่อไปนี้ และเขียนสรุปผู้บริหารสั้นๆ 3-4 บรรทัด (ภาษาไทย):
      
      ข้อมูลดิบ:
      - จำนวนวันลารวม: ${stats.totalLeaves} วัน
      - การลาสูงสุด 3 อันดับแรก: ${stats.leavesByType.slice(0, 3).map(l => `${l.name} (${l.count} วัน)`).join(', ')}
      - เดือนที่มีการลามากที่สุด: ${stats.monthlyStats.sort((a,b) => b.days - a.days)[0]?.name}
      
      เน้นที่แนวโน้มและข้อเสนอแนะสั้นๆ อย่างสุภาพและเป็นทางการ
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "ไม่สามารถสร้างบทวิเคราะห์ได้";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับระบบ AI";
  }
};