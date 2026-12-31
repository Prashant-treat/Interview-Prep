import { GoogleGenAI } from "@google/genai";
import {
    conceptExplainPrompt,
    questionAnswerPrompt,
} from "../Utils/prompts.js";
import "dotenv/config"

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// Reusable Gemini response handler
const generateAIResponse = async (prompt) => {


    const response = await ai.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
    });

    const rawText = response.output_text;


    if (!rawText) {
        throw new Error("Gemini returned an empty response");
    }

    // Remove Markdown JSON code fences
    const cleanedText = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/, "")
        .replace(/\s*```$/, "")
        .trim();


    console.log("3. Raw Gemini output:", rawText);
    return JSON.parse(cleanedText);


};

// @desc    Generate interview questions and answers using Gemini
// @route   POST/api/ai/generate-questions
// @access Private
const generateInterviewQuestions = async (req, res) => {
    try {
        const { role, experience, topicsToFocus, numberOfQuestions } = req.body;

        if (!role || !experience || !topicsToFocus || !numberOfQuestions) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        const prompt = questionAnswerPrompt(
            role,
            experience,
            topicsToFocus,
            numberOfQuestions,
        );
        const data = await generateAIResponse(prompt);

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: "Failed to generate questions",
            error: error.message,
        });
    }
};

// @desc Generate explains a interview question
// @route POST /api/ai/generate-explanation
// @access Private
const generateConceptExplanation = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res
                .status(400)
                .json({ message: "Missing required field: question" });
        }

        const prompt = conceptExplainPrompt(question);
        const data = await generateAIResponse(prompt);

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            message: "Failed to generate explanation",
            error: error.message,
        });
    }
};

export { generateInterviewQuestions, generateConceptExplanation };
