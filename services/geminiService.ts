import { GoogleGenAI } from "@google/genai";
import { FinancialSnapshot } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  analyzeFinances: async (snapshot: FinancialSnapshot): Promise<string> => {
    const model = 'gemini-3-pro-preview';

    // Prepare a concise summary of the data for the prompt
    const dataSummary = JSON.stringify({
      totalNetWorth: snapshot.netWorth,
      assets: snapshot.totalAssets,
      liabilities: snapshot.totalLiabilities,
      accounts: snapshot.accounts.map(a => ({ name: a.name, type: a.type, balance: a.balance })),
      recentTransactions: snapshot.transactions.slice(0, 15).map(t => ({
        date: t.date,
        desc: t.description,
        amt: t.amount,
        cat: t.category
      }))
    });

    const prompt = `
      You are an expert financial advisor using the WealthFlow AI system.
      Analyze the following financial snapshot JSON data:
      ${dataSummary}

      Please provide a response in Markdown format covering:
      1. **Financial Health Score**: Rate from 0-100 with a brief explanation.
      2. **Key Insights**: 3 bullet points observing trends (e.g., high spending in specific categories, asset allocation balance).
      3. **Actionable Advice**: 2 specific recommendations to improve net worth or reduce unnecessary expenses.
      4. **Mock Forecast**: Based on recent history, predict next month's potential savings if strict budgeting is applied.

      Keep the tone professional, encouraging, and concise.
    `;

    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
            thinkingConfig: { thinkingBudget: 1024 } // Use a bit of thinking for better analysis
        }
      });

      return response.text || "Unable to generate analysis at this time.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I'm having trouble connecting to the AI financial brain right now. Please check your API key configuration.";
    }
  }
};
