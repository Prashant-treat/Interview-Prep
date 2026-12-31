import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function test0() {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: "Say hello"
        });

        console.log(response.text);
    } catch (error) {
        console.error("Actual error:", error);
    }
}

async function test1() {
    
console.log("API key loaded:", Boolean(process.env.GEMINI_API_KEY));
console.log("Starting Gemini test...");

try {
    const response = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: "Say hello in one sentence",
    });

    console.log("SUCCESS:", response.output_text);
} catch (error) {
    console.error("FAILED:", error);
}
}


test0();
test1();
