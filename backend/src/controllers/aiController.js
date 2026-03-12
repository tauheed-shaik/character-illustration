const axios = require("axios");

/**
 * Procedural AI Controller
 * Updated to use the T2I Worker API (POST) for image generation.
 */

const GROQ_CONFIG = {
  apiKey: process.env.GROK_API_KEY,
  model: process.env.GROK_MODEL_CUSTOM,
  endpoint: process.env.GROK_ENDPOINT || "https://api.groq.com/openai/v1/chat/completions"
};

console.log("-----------------------------------------");
console.log("   Groq AI Controller v5.3 Initialized   ");
console.log("   Active Model:", GROQ_CONFIG.model);
console.log("-----------------------------------------");

// Utility: sleep for simulation
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function callGroq(messages) {
  try {
    const response = await axios.post(GROQ_CONFIG.endpoint, {
      model: GROQ_CONFIG.model,
      messages,
      temperature: 0.7,
      max_tokens: 1024
    }, {
      headers: {
        'Authorization': `Bearer ${GROQ_CONFIG.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    return response.data.choices[0].message.content;
  } catch (e) {
    console.error("Groq API Error:", e.response?.data || e.message);
    throw e;
  }
}

// ------------------------------------------------------------------
// NEW STREAMING ENDPOINT FOR FREE GENERATION
// ------------------------------------------------------------------
exports.generateImageStream = async (req, res) => {
  const { prompt, model } = req.body;

  // Set headers for Server-Sent Events
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const sendEvent = (data) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    console.log(`[Stream] Generating image for: "${prompt}" (Model: ${model || 'turbo'})`);

    // 1. Processing Step
    sendEvent({ status: 'processing', message: 'Converting prompt to neural vectors...' });
    await sleep(600);

    // 2. Refinement Step
    sendEvent({ status: 'processing', message: 'Optimizing visual synthesis...' });

    // 3. Generation Step (Smart Fallback Logic)
    const t2iBase = "https://t2i.mcpcore.xyz";
    const modelsToTry = [model || 'turbo', 'flux', 'magic'];
    let lastError = null;
    let success = false;

    for (const targetModel of modelsToTry) {
      try {
        console.log(`[Stream] Attempting synthesis with: ${targetModel}`);
        if (targetModel !== modelsToTry[0]) {
          sendEvent({ status: 'processing', message: `Retrying with ${targetModel} engine...` });
        }

        const t2iRes = await axios.post(`${t2iBase}/generate`, {
          prompt,
          model: targetModel,
          orientation: 'square'
        });

        if (t2iRes.data && t2iRes.data.imageUrl) {
          sendEvent({ status: 'complete', imageUrl: t2iRes.data.imageUrl });
          success = true;
          break;
        }
      } catch (apiErr) {
        lastError = apiErr.response?.data?.error || apiErr.message;
        console.error(`[Stream] ${targetModel} failed:`, lastError);
        // Continue to next model if it's an upstream/server error
        continue;
      }
    }

    if (!success) {
      throw new Error(lastError || "All visual engines are currently offline.");
    }

    res.end();

  } catch (error) {
    console.error("Stream Error:", error);
    sendEvent({ status: 'error', message: 'Generation failed: ' + error.message });
    res.end();
  }
};

exports.suggest = async (req, res) => {
  const { mode, traits, notes } = req.body || {};
  let system = "You are an expert 3D Character Designer.";
  let user = `Suggest design variations for: ${JSON.stringify(traits)}.`;

  if (mode === 'personality') {
    user = `Generate a cinematic backstory and personality for a character with these traits: ${JSON.stringify(traits)}. Be creative and concise.`;
  }

  try {
    const content = await callGroq([
      { role: "system", content: system },
      { role: "user", content: user }
    ]);
    res.json({ content });
  } catch (e) {
    res.status(500).json({ content: "Cognitive core offline. Using local heuristics." });
  }
};

exports.generateImage = async (req, res) => {
  const { prompt, model } = req.body || {};
  if (!prompt) return res.status(400).json({ message: 'Prompt required' });

  const t2iBase = "https://t2i.mcpcore.xyz";
  const modelsToTry = [model || 'turbo', 'flux', 'magic'];
  let lastError = null;

  for (const targetModel of modelsToTry) {
    try {
      const t2iRes = await axios.post(`${t2iBase}/generate`, {
        prompt,
        model: targetModel,
        orientation: 'square'
      });

      if (t2iRes.data && t2iRes.data.imageUrl) {
        return res.json({ imageUrl: t2iRes.data.imageUrl, prompt, model: targetModel });
      }
    } catch (e) {
      lastError = e.response?.data?.error || e.message;
      console.error(`[Static] ${targetModel} fallback triggered:`, lastError);
      continue;
    }
  }

  res.status(500).json({ message: "Visual synthesis failed across all engines.", error: lastError });
};

exports.getModels = async (req, res) => {
  try {
    const response = await axios.get("https://t2i.mcpcore.xyz/models");
    res.json(response.data);
  } catch (e) {
    res.status(500).json({ success: false, message: "Failed to fetch models" });
  }
};

exports.getStats = async (req, res) => {
  try {
    const response = await axios.get("https://t2i.mcpcore.xyz/stats");
    res.json(response.data);
  } catch (e) {
    res.status(500).json({ success: false, message: "Failed to fetch stats" });
  }
};
