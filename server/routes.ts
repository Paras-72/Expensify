import type { Express } from "express";
import { createServer, type Server } from "http";
import { analyzeReceipt } from "./openai";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Receipt analysis endpoint
  app.post("/api/receipts/analyze", async (req, res) => {
    try {
      const { image } = req.body;

      if (!image || typeof image !== "string") {
        return res.status(400).json({ 
          error: "Invalid request: 'image' field with base64-encoded image data is required" 
        });
      }

      const result = await analyzeReceipt(image);
      res.json(result);
    } catch (error) {
      console.error("Error analyzing receipt:", error);
      
      if (error instanceof Error) {
        if (error.message.includes("OPENAI_API_KEY")) {
          return res.status(500).json({ 
            error: "OpenAI API key is not configured. Please set the OPENAI_API_KEY environment variable." 
          });
        }
        return res.status(500).json({ 
          error: `Failed to analyze receipt: ${error.message}` 
        });
      }
      
      res.status(500).json({ 
        error: "An unexpected error occurred while analyzing the receipt" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
