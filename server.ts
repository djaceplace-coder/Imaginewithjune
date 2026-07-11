import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { HfInference } from "@huggingface/inference";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { GoogleGenAI } from '@google/genai';
import { createClient } from '@supabase/supabase-js';
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/generate", async (req, res) => {
    try {
      const { task, prompt, businessArchetype, contentType, documentType } = req.body;
      const authHeader = req.headers.authorization;
      
      let userId: string | null = null;
      let tier = 'user'; // default free tier
      
      if (authHeader && authHeader.startsWith('Bearer ')) {
         const token = authHeader.split(' ')[1];
         if (token) {
             const { data: { user }, error: authError } = await supabase.auth.getUser(token);
             if (user) {
                 userId = user.id;
                 const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
                 if (profile?.role) {
                     tier = profile.role;
                 }
             }
         }
      }

      // Check quota if authenticated
      if (userId) {
          const now = new Date();
          const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
          
          const { count, error: usageError } = await supabase
            .from('api_usage')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', userId)
            .gte('created_at', monthStart);
            
          const usageCount = count || 0;
          let quotaLimit = 10;
          if (tier === 'creator') quotaLimit = 100;
          if (tier === 'business') quotaLimit = 500;
          
          if (usageCount >= quotaLimit) {
             return res.status(429).json({ error: "Monthly generation quota exceeded." });
          }
      }

      let provider = "huggingface";
      let model = "";

      if (task === "image" || task === "brand") {
          provider = (tier === 'creator' || tier === 'business') ? "nanobanana" : "huggingface";
          model = (provider === "nanobanana") ? "gemini-3.1-flash-image" : "black-forest-labs/FLUX.1-schnell";
      } else {
          provider = "huggingface";
          model = (tier === 'creator' || tier === 'business') ? "meta-llama/Llama-3.3-70B-Instruct" : "meta-llama/Llama-3.2-1B-Instruct";
      }

      let generatedImageUrl: string | null = null;
      let generatedText: string | null = null;
      let generatedDocumentUrl: string | null = null;
      
      if (task === "image" || task === "brand") {
        if (provider === "nanobanana") {
            const geminiKey = process.env.GEMINI_API_KEY;
            if (!geminiKey) {
                return res.status(500).json({ error: "GEMINI_API_KEY is not configured for Nano Banana." });
            }
            
            const ai = new GoogleGenAI({ apiKey: geminiKey });
            const selectedModel = model || "gemini-3.1-flash-image";
            
            try {
                const response = await ai.models.generateImages({
                    model: selectedModel,
                    prompt: `${businessArchetype ? businessArchetype + ' brand, ' : ''}${prompt}`,
                    config: {
                        numberOfImages: 1,
                        outputMimeType: "image/jpeg",
                        aspectRatio: "1:1"
                    }
                });
                
                const base64Image = response.generatedImages[0].image.imageBytes;
                generatedImageUrl = `data:image/jpeg;base64,${base64Image}`;
            } catch (error: any) {
                console.error("Nano Banana / Gemini Error:", error);
                return res.status(500).json({ 
                    error: "Nano Banana generation failed.", 
                    details: error.message 
                });
            }
        } else {
            // Hugging Face text-to-image
            const hfToken = process.env.HF_TOKEN;
            if (!hfToken) {
              return res.status(500).json({ error: "HF_TOKEN is not configured." });
            }
            const hf = new HfInference(hfToken);
            try {
                const response = await hf.textToImage({
                    inputs: `${businessArchetype ? businessArchetype + ' brand, ' : ''}${prompt}`,
                    model: model,
                    parameters: { negative_prompt: "blurry, low quality, distorted" }
                });
                const buffer = await response.arrayBuffer();
                const base64 = Buffer.from(buffer).toString('base64');
                generatedImageUrl = `data:${response.type};base64,${base64}`;
            } catch (error: any) {
                console.error("Hugging Face API Error:", error);
                return res.status(500).json({ 
                    error: "Hugging Face generation failed.", 
                    details: error.message,
                    status: error.statusCode || error.status
                });
            }
        }
      } else if (task === "content") {
          const hfToken = process.env.HF_TOKEN;
          if (!hfToken) {
            return res.status(500).json({ error: "HF_TOKEN is not configured." });
          }
          const hf = new HfInference(hfToken);
          
          if (contentType === "document") {
              try {
                  const completion = await hf.chatCompletion({
                      model: model,
                      messages: [
                          { role: "system", content: `You are an expert strategist generating a formal document (${documentType}) for a ${businessArchetype} brand.` },
                          { role: "user", content: prompt }
                      ],
                      max_tokens: 800
                  });
                  generatedText = completion.choices[0]?.message?.content || "";
                  
                  // Generate PDF
                  const pdfDoc = await PDFDocument.create();
                  const page = pdfDoc.addPage();
                  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
                  const { width, height } = page.getSize();
                  
                  page.drawText(`Document: ${documentType} - ${businessArchetype}`, {
                      x: 50,
                      y: height - 50,
                      size: 20,
                      font
                  });
                  
                  const words = generatedText.split(' ');
                  let line = '';
                  let y = height - 100;
                  for (const word of words) {
                      const testLine = line + word + ' ';
                      const textWidth = font.widthOfTextAtSize(testLine, 12);
                      if (textWidth > width - 100) {
                          page.drawText(line, { x: 50, y, size: 12, font });
                          line = word + ' ';
                          y -= 20;
                      } else {
                          line = testLine;
                      }
                      if (y < 50) break; 
                  }
                  if (line) page.drawText(line, { x: 50, y, size: 12, font });
                  
                  const pdfBytes = await pdfDoc.save();
                  const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
                  generatedDocumentUrl = `data:application/pdf;base64,${pdfBase64}`;
              } catch (error: any) {
                   console.error("Hugging Face API Error:", error);
                   return res.status(500).json({ 
                       error: "Hugging Face generation failed.", 
                       details: error.message,
                       status: error.statusCode || error.status
                   });
              }
          } else {
              try {
                  const completion = await hf.chatCompletion({
                      model: model,
                      messages: [
                          { role: "system", content: `You are an expert copywriter for a ${businessArchetype} brand.` },
                          { role: "user", content: prompt }
                      ],
                      max_tokens: 500
                  });
                  generatedText = completion.choices[0]?.message?.content || "";
              } catch (error: any) {
                   console.error("Hugging Face API Error:", error);
                   return res.status(500).json({ 
                       error: "Hugging Face generation failed.", 
                       details: error.message,
                       status: error.statusCode || error.status
                   });
              }
          }
      } else {
         return res.status(400).json({ error: "Invalid task type" });
      }

      // Log usage and generated asset
      if (userId) {
          try {
             await supabase.from('api_usage').insert({
                 user_id: userId,
                 // add other columns if needed
             });
             
             await supabase.from('generated_assets').insert({
                 user_id: userId,
                 task_type: task,
                 prompt: prompt,
                 model_used: model,
                 provider: provider
             });
          } catch (e) {
             console.error("Failed to log usage/asset", e);
          }
      }

      return res.json({ 
          imageUrl: generatedImageUrl, 
          text: generatedText, 
          documentUrl: generatedDocumentUrl 
      });

    } catch (error: any) {
      console.error("Error in generation:", error);
      res.status(500).json({ error: error.message || "Failed to generate" });
    }
  });

  app.post("/api/export-pdf", async (req, res) => {
    try {
      const { text, documentType, businessArchetype } = req.body;
      const pdfDoc = await PDFDocument.create();
      const page = pdfDoc.addPage();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const { width, height } = page.getSize();
      
      page.drawText(`Document: ${documentType} - ${businessArchetype || 'June Studios'}`, {
          x: 50,
          y: height - 50,
          size: 20,
          font
      });
      
      const words = (text || "").split(' ');
      let line = '';
      let y = height - 100;
      for (const word of words) {
          const testLine = line + word + ' ';
          const textWidth = font.widthOfTextAtSize(testLine, 12);
          if (textWidth > width - 100) {
              page.drawText(line, { x: 50, y, size: 12, font });
              line = word + ' ';
              y -= 20;
          } else {
              line = testLine;
          }
          if (y < 50) break; 
      }
      if (line) page.drawText(line, { x: 50, y, size: 12, font });
      
      const pdfBytes = await pdfDoc.save();
      const pdfBase64 = Buffer.from(pdfBytes).toString('base64');
      const pdfDataUri = `data:application/pdf;base64,${pdfBase64}`;
      
      res.json({ documentUrl: pdfDataUri });
    } catch (error: any) {
      console.error("PDF Export Error:", error);
      res.status(500).json({ error: "Failed to generate PDF" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
