import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Body parser with support for base64 images
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    time: new Date().toISOString(),
  });
});

// Gemini AI Design Analyzer API
app.post('/api/gemini/analyze-design', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: 'NO_API_KEY',
        message: 'Gemini API key is not configured on the server. Please enter details manually or configure GEMINI_API_KEY in settings.',
      });
    }

    const { imageBase64, mimeType = 'image/jpeg', imageUrl, currentTitle, currentCategory } = req.body;

    if (!imageBase64 && !imageUrl) {
      return res.status(400).json({ error: 'Missing image data (imageBase64 or imageUrl is required).' });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemPrompt = `You are a world-class Senior Design Director and Brand Strategist assisting graphic designer Muhammad Hamid with cataloging portfolio case studies.
Analyze the provided graphic design or branding image and generate realistic, professional portfolio metadata.

STRICT CONSTRAINTS:
1. NEVER invent specific real-world client names, real trademarked brands unless obvious, false awards, fake revenue metrics, or exaggerated claims.
2. The category MUST strictly be one of these exact 7 options:
   - "Brand Identity"
   - "Social Media Design"
   - "Advertising & Marketing"
   - "Packaging Design"
   - "Print Design"
   - "YouTube & Content"
   - "Web Graphics"
3. The industry should be a realistic domain (e.g. "Skincare & Cosmetics", "Technology & SaaS", "Luxury & Fashion", "Food & Beverage", "Real Estate & Architecture", "Fitness & Wellness", "Restaurant & Hospitality", "Automotive", "E-commerce & Retail").
4. Formulate an articulate, agency-standard Case Study Breakdown:
   - Challenge: The strategic design problem being solved.
   - Creative Direction: Aesthetic vision, typography hierarchy, and tonal rationale.
   - Design Solution: The concrete execution and visual artifacts produced.
5. Provide realistic software tools (e.g., Adobe Illustrator, Photoshop, InDesign, Figma, Cinema 4D, After Effects).
6. Provide realistic deliverables / services provided.
7. Return strictly valid JSON conforming to the requested schema.`;

    let contentParts: any[] = [];

    if (imageBase64) {
      // Strip data:image/...;base64, prefix if present
      const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+]+;base64,/, '');
      contentParts.push({
        inlineData: {
          mimeType: mimeType || 'image/jpeg',
          data: cleanBase64,
        },
      });
    } else if (imageUrl && typeof imageUrl === 'string' && imageUrl.startsWith('http')) {
      try {
        const imgRes = await fetch(imageUrl);
        if (imgRes.ok) {
          const arrayBuffer = await imgRes.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const fetchedMime = imgRes.headers.get('content-type') || 'image/jpeg';
          contentParts.push({
            inlineData: {
              mimeType: fetchedMime.includes('png') ? 'image/png' : fetchedMime.includes('webp') ? 'image/webp' : 'image/jpeg',
              data: buffer.toString('base64'),
            },
          });
        }
      } catch (fetchErr) {
        console.warn('Could not fetch external image for AI analysis:', fetchErr);
      }
    }

    contentParts.push({
      text: `Analyze this graphic design work${currentTitle ? ` (draft title: "${currentTitle}")` : ''}${currentCategory ? ` (draft category: "${currentCategory}")` : ''}.
Return a JSON object with:
{
  "title": "Creative project title with brand style (e.g. AURA Botanicals — Luxury Skincare Identity)",
  "category": "One of the exact 7 categories",
  "industry": "Industry domain",
  "shortDescription": "1 concise, punchy sentence (15-25 words) summarizing the design outcome",
  "detailedDescription": "2-3 polished sentences explaining the scope and aesthetic execution",
  "challenge": "1-2 sentences on the strategic creative challenge",
  "creativeDirection": "1-2 sentences on the typography, colors, and layout philosophy",
  "designSolution": "1-2 sentences on the tangible design outcome and visual impact",
  "toolsUsed": ["Tool 1", "Tool 2", "Tool 3"],
  "servicesProvided": ["Service 1", "Service 2", "Service 3", "Service 4"],
  "year": "2024",
  "suggestedColorPalette": ["#HEX1", "#HEX2", "#HEX3", "#HEX4"]
}`,
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: { parts: contentParts },
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        temperature: 0.4,
      },
    });

    const text = response.text || '{}';
    let parsedResult;
    try {
      parsedResult = JSON.parse(text);
    } catch (err) {
      console.error('Failed to parse Gemini JSON response:', text);
      return res.status(500).json({ error: 'FAILED_TO_PARSE_AI_RESPONSE', raw: text });
    }

    return res.json({
      success: true,
      suggestion: parsedResult,
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/analyze-design:', error);
    return res.status(500).json({
      error: 'AI_ANALYSIS_FAILED',
      message: error?.message || 'Failed to analyze design image with AI',
    });
  }
});

// Setup Vite development middleware or production static server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
