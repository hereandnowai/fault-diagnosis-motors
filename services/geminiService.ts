
import { GoogleGenAI, Type } from "@google/genai";
import type { MotorData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = "gemini-2.5-flash";

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    healthScore: { type: Type.NUMBER, description: "A score from 0 to 100 representing the motor's health." },
    status: { type: Type.STRING, enum: ["Healthy", "Warning", "Critical"], description: "Overall status of the motor." },
    vibration: {
      type: Type.OBJECT,
      properties: {
        x: { type: Type.NUMBER, description: "Vibration on the X-axis (m/s^2)." },
        y: { type: Type.NUMBER, description: "Vibration on the Y-axis (m/s^2)." },
        z: { type: Type.NUMBER, description: "Vibration on the Z-axis (m/s^2)." },
      },
      required: ["x", "y", "z"],
    },
    current: { type: Type.NUMBER, description: "Electrical current in Amperes." },
    temperature: { type: Type.NUMBER, description: "Motor temperature in Celsius." },
    fault: {
      type: Type.OBJECT,
      properties: {
        type: { type: Type.STRING, enum: ["None", "Bearing Fault", "Rotor Imbalance", "Stator Winding Fault", "Overheating"], description: "Type of fault detected." },
        severity: { type: Type.STRING, enum: ["None", "Low", "Medium", "High"], description: "Severity of the fault." },
        recommendation: { type: Type.STRING, description: "Recommended action to fix the fault." },
        affectedParameters: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Sensor parameters indicating the fault." }
      },
      required: ["type", "severity", "recommendation", "affectedParameters"],
    },
    rul: { type: Type.NUMBER, description: "Estimated Remaining Useful Life in operating hours." },
  },
  required: ["healthScore", "status", "vibration", "current", "temperature", "fault", "rul"],
};

const generatePrompt = (previousState?: MotorData): string => {
  if (previousState) {
    const isFaulty = previousState.healthScore < 85;
    const trend = isFaulty ? "The motor's condition is degrading. Generate data showing a progression of the existing fault or a new related issue. Health score should decrease." : "The motor is running well. Generate data for a healthy state, with minor random fluctuations. Health score should be high.";
    return `
      Simulate the next set of sensor data for an electric motor.
      The previous state was: ${JSON.stringify(previousState)}.
      ${trend}
      The motor is currently ${previousState.status}.
      Generate a new JSON object conforming to the schema. Make the data realistic and slightly different from the previous state.
    `;
  }
  return `
    Simulate the initial sensor data for an electric motor.
    Generate a JSON object for a healthy motor.
    The JSON object must conform to the required schema.
  `;
};

export const fetchMotorData = async (previousState?: MotorData): Promise<MotorData> => {
  try {
    const prompt = generatePrompt(previousState);
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      }
    });

    const text = response.text.trim();
    return JSON.parse(text) as MotorData;
  } catch (error) {
    console.error("Error fetching or parsing motor data from Gemini API:", error);
    // Return a default "offline" state on error
    return {
      healthScore: 0,
      status: 'Offline',
      vibration: { x: 0, y: 0, z: 0 },
      current: 0,
      temperature: 0,
      fault: {
        type: 'None',
        severity: 'None',
        recommendation: 'Connection to diagnostics server failed. Check network.',
        affectedParameters: []
      },
      rul: 0,
    };
  }
};
