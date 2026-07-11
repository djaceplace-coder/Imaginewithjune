import type { VercelRequest, VercelResponse } from '@vercel/node';
import { HfInference } from "@huggingface/inference";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { GoogleGenAI } from '@google/genai';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS handling if needed
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { task, model, provider, prompt, businessArchetype } = req.body;
    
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
              const imageUrl = `data:image/jpeg;base64,${base64Image}`;
              return res.status(200).json({ imageUrl, text: null });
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
          const selectedModel = model || "black-forest-labs/FLUX.1-schnell";
          try {
              const response = await hf.textToImage({
                  inputs: `${businessArchetype ? businessArchetype + ' brand, ' : ''}${prompt}`,
                  model: selectedModel,
                  parameters: { negative_prompt: "blurry, low quality, distorted" }
              });
              const buffer = await response.arrayBuffer();
              const base64 = Buffer.from(buffer).toString('base64');
              const imageUrl = `data:${response.type};base64,${base64}`;
              return res.status(200).json({ imageUrl, text: null });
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
        const selectedModel = model || "meta-llama/Llama-3.2-1B-Instruct";
        try {
            const completion = await hf.chatCompletion({
                model: selectedModel,
                messages: [
                    { role: "system", content: `You are an expert copywriter for a ${businessArchetype} brand.` },
                    { role: "user", content: prompt }
                ],
                max_tokens: 500
            });
            const generatedText = completion.choices[0]?.message?.content || "";
            return res.status(200).json({ text: generatedText, imageUrl: null });
        } catch (error: any) {
             console.error("Hugging Face API Error:", error);
             return res.status(500).json({ 
                 error: "Hugging Face generation failed.", 
                 details: error.message,
                 status: error.statusCode || error.status
             });
        }
    } else if (task === "documents") {
        const hfToken = process.env.HF_TOKEN;
        if (!hfToken) {
          return res.status(500).json({ error: "HF_TOKEN is not configured." });
        }
        const hf = new HfInference(hfToken);
        const selectedModel = model || "meta-llama/Llama-3.2-1B-Instruct";
        
        try {
            const completion = await hf.chatCompletion({
                model: selectedModel,
                messages: [
                    { role: "system", content: `You are an expert strategist generating a formal document for a ${businessArchetype} brand.` },
                    { role: "user", content: prompt }
                ],
                max_tokens: 800
            });
            const generatedText = completion.choices[0]?.message?.content || "";
            
            // Generate PDF
            const pdfDoc = await PDFDocument.create();
            const page = pdfDoc.addPage();
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            const { width, height } = page.getSize();
            
            page.drawText(`Document: ${businessArchetype} Strategy`, {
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
            const pdfDataUri = `data:application/pdf;base64,${pdfBase64}`;
            
            return res.status(200).json({ documentUrl: pdfDataUri, text: generatedText, imageUrl: null });
        } catch (error: any) {
             console.error("Hugging Face API Error:", error);
             return res.status(500).json({ 
                 error: "Hugging Face generation failed.", 
                 details: error.message,
                 status: error.statusCode || error.status
             });
        }
    }

    return res.status(400).json({ error: "Invalid task type" });
  } catch (error: any) {
    console.error("Error in generation handler:", error);
    return res.status(500).json({ error: error.message || "Failed to handle generation" });
  }
}
