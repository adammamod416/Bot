import { GoogleGenAI, Type } from "@google/genai";

// This service is now used to verify bot submissions with AI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface VerificationResult {
    isValid: boolean;
    reason: string;
}

export async function verifyBotWithAI(
    name: string,
    username: string,
    description: string,
    codeContent: string | null
): Promise<VerificationResult> {
    const model = "gemini-2.5-flash";

    const prompt = `
        You are an expert code reviewer for a public Telegram bot gallery. 
        Your task is to perform a quick, automated check on a new submission to prevent spam, duplicates, and non-functional code.
        Analyze the following Telegram bot submission and determine if it is valid.

        Bot Details:
        - Name: ${name}
        - Username: @${username}
        - Description: ${description}

        Uploaded Code File Content:
        ${codeContent ? `\`\`\`\n${codeContent}\n\`\`\`` : "No code file was uploaded."}

        Verification Checks:
        1. Username Validity: Does the username end with 'bot' or '_bot' and contain only valid characters (alphanumeric and underscores)?
        2. Code Correctness: If code is provided, does it appear to be a functional Telegram bot script? Look for imports of common Telegram bot libraries (like telebot, python-telegram-bot, node-telegram-bot-api, grammY, etc.) and basic bot logic (like command handlers or message listeners). The code doesn't need to be perfect, just plausible.
        3. Originality: Is the code a generic, unmodified "hello world" example or boilerplate directly copied from a tutorial without any changes? We want submissions that show at least a little unique effort.

        Based on these checks, is the submission valid?
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        isValid: {
                            type: Type.BOOLEAN,
                            description: 'True if the submission passes all checks, false otherwise.'
                        },
                        reason: {
                            type: Type.STRING,
                            description: 'A brief, user-friendly explanation for the decision. If valid, say "Looks good!". If invalid, explain why (e.g., "The username seems invalid," or "The code appears to be a generic example.").'
                        }
                    },
                    required: ['isValid', 'reason']
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText) as VerificationResult;
        return result;

    } catch (error) {
        console.error("Error verifying with Gemini API:", error);
        return {
            isValid: false,
            reason: "Could not verify with AI at the moment. Please try again later."
        };
    }
}
