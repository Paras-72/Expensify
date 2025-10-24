import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const MODEL = "gpt-4o";

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  
  if (!openaiClient) {
    openaiClient = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  
  return openaiClient;
}

export interface ReceiptLineItem {
  description: string;
  amount: number;
  quantity?: number;
}

export interface ReceiptAnalysisResult {
  merchant: string;
  amount: number;
  currency: string;
  date: string; // YYYY-MM-DD format
  suggestedCategory: string;
  description: string;
  lineItems?: ReceiptLineItem[];
}

export async function analyzeReceipt(base64Image: string): Promise<ReceiptAnalysisResult> {
  const client = getOpenAIClient();

  const prompt = `Analyze this receipt image and extract the following information in JSON format:
- merchant: The name of the merchant/store
- amount: The total amount paid (as a number)
- currency: The currency code (e.g., USD, EUR, GBP)
- date: The transaction date in YYYY-MM-DD format
- suggestedCategory: A suggested category for this expense (e.g., "Groceries", "Restaurants", "Transportation", "Shopping", "Utilities", "Entertainment", "Healthcare", "Other")
- description: A brief description of the purchase
- lineItems: An array of line items with description, amount, and optional quantity

Provide the response as a valid JSON object with these exact field names.`;

  const response = await client.chat.completions.create({
    model: MODEL,
    max_completion_tokens: 8192,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: prompt,
          },
          {
            type: "image_url",
            image_url: {
              url: `data:image/jpeg;base64,${base64Image}`,
            },
          },
        ],
      },
    ],
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  
  if (!content) {
    throw new Error("No response from OpenAI");
  }

  try {
    const result = JSON.parse(content) as ReceiptAnalysisResult;
    return result;
  } catch (error) {
    throw new Error(`Failed to parse OpenAI response: ${error}`);
  }
}
