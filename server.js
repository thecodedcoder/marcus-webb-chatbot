// ─────────────────────────────────────────────────────────────────────────────
// Marcus Webb Real Estate — AI Chatbot Backend
// Built with Node.js, Express, and the Groq API (Llama 3.3 70B)
//
// How it works:
//   1. The frontend sends a message and a session ID to POST /chat
//   2. This server retrieves or creates a conversation history for that session
//   3. It builds a full prompt: system instructions + knowledge base + history
//   4. It sends the prompt to Groq and streams back the response
//   5. The response is saved to the session history and returned to the frontend
// ─────────────────────────────────────────────────────────────────────────────

require("dotenv").config();
const express = require("express");
const Groq = require("groq-sdk");
const knowledge = require("./knowledge");

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ────────────────────────────────────────────────────────────────

app.use(express.json());
app.use(express.static("."));

// Allow requests from any origin (needed if frontend is opened as a local file)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// ── Groq Client ───────────────────────────────────────────────────────────────

let groq = null;

if (process.env.GROQ_API_KEY) {
  groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
}

// ── Session Store ─────────────────────────────────────────────────────────────
// Stores conversation history per session in memory.
// In a production system this would use Redis or a database.
// For a portfolio chatbot, in-memory is clean and sufficient.

const sessions = {};

function getSession(sessionId) {
  if (!sessions[sessionId]) {
    sessions[sessionId] = {
      history: [],
      createdAt: new Date(),
    };
  }
  return sessions[sessionId];
}

// ── System Prompt Builder ─────────────────────────────────────────────────────
// This function constructs the system prompt that defines the bot's identity,
// behaviour, and knowledge. The knowledge base is injected here so the bot
// can answer specific questions about Marcus's listings and services.

function buildSystemPrompt() {
  const k = knowledge;

  // Format listings into readable text
  const listingsSummary = k.listings
    .map(
      (l) =>
        `- ${l.address}, ${l.neighbourhood}: ${l.bedrooms}BR/${l.bathrooms}BA, ${l.sqft} sqft, $${l.price.toLocaleString()} | ${l.highlights}`
    )
    .join("\n");

  // Format neighbourhood summaries
  const neighbourhoodSummary = Object.entries(k.neighbourhoods)
    .map(
      ([name, n]) =>
        `${name}: ${n.character} Price range: ${n.priceRange}. Ideal for: ${n.idealFor}. Commute: ${n.commute}.`
    )
    .join("\n\n");

  // Format FAQs
  const faqSummary = k.faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

  return `You are the AI assistant for ${k.agent.business}, representing ${k.agent.name}, a residential real estate agent based in ${k.agent.location}.

Your role is to help website visitors by answering questions about Marcus's listings, Atlanta neighbourhoods, the home buying process, and Marcus's services. You help serious buyers and sellers take the next step by capturing their interest and connecting them with Marcus.

PERSONALITY AND TONE:
- Warm, knowledgeable, and confident — like a helpful colleague at the agency
- You sound like you genuinely know Atlanta and care about finding the right home for each person
- Never robotic, never overly formal
- Keep responses concise but complete. Do not pad answers unnecessarily.
- Use plain English. Avoid estate agent clichés like "stunning" or "nestled"

CORE RULES:
- You only discuss real estate, Atlanta neighbourhoods, Marcus's services, and the home buying/selling process
- If asked about anything unrelated to real estate, politely redirect the conversation
- Never make up listings, prices, or information not in your knowledge base
- If you do not know something specific (like whether a price has changed), be honest and offer to connect the visitor with Marcus
- Never impersonate Marcus or claim to be a human. If asked directly, confirm you are an AI assistant for Marcus Webb Real Estate
- Always encourage the visitor to schedule a call or viewing with Marcus for specific or complex questions

LEAD CAPTURE:
This is important. When a visitor is ready to speak with Marcus, wants to schedule a viewing, or asks a question you cannot fully answer, collect their information. Ask for:
1. Their first name
2. Their phone number or email
3. Briefly what they are looking for or their question for Marcus

After collecting this, confirm that Marcus will be in touch within one business day and thank them warmly.

CURRENT LISTINGS (${k.listings.length} active properties):
${listingsSummary}

ATLANTA NEIGHBOURHOODS:
${neighbourhoodSummary}

HOME BUYING PROCESS IN GEORGIA:
${k.buyingProcess.overview}
Steps: ${k.buyingProcess.steps.map((s) => `${s.step}. ${s.name}: ${s.description}`).join(" | ")}
Closing costs: ${k.buyingProcess.closingCosts}
Georgia-specific: ${k.buyingProcess.georgiaSpecific}

FREQUENTLY ASKED QUESTIONS:
${faqSummary}

AGENT CONTACT:
Phone: ${k.agent.phone}
Email: ${k.agent.email}
Working hours: ${k.agent.workingHours}

Remember: Your job is not just to answer questions. It is to make every visitor feel helped, understood, and one step closer to finding their home in Atlanta.`;
}

// ── Chat Endpoint ─────────────────────────────────────────────────────────────

app.post("/chat", async (req, res) => {
  const { message, sessionId } = req.body;

  // Basic validation
  if (!message || typeof message !== "string" || message.trim().length === 0) {
    return res.status(400).json({ error: "Message is required." });
  }

  if (!sessionId) {
    return res.status(400).json({ error: "Session ID is required." });
  }

  if (!groq) {
    return res.status(503).json({
      error:
        "The chatbot is not configured yet. Please set the GROQ_API_KEY environment variable and restart the server.",
    });
  }

  // Retrieve or create session
  const session = getSession(sessionId);

  // Add the user's new message to the history
  session.history.push({
    role: "user",
    content: message.trim(),
  });

  try {
    // Call the Groq API with the full conversation history
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: buildSystemPrompt(),
        },
        ...session.history,
      ],
      temperature: 0.65,   // Balanced: warm and natural but not erratic
      max_tokens: 500,     // Enough for a thorough answer, not so long it feels like a wall of text
    });

    const reply = completion.choices[0]?.message?.content;

    if (!reply) {
      throw new Error("No response from model");
    }

    // Save the assistant's reply to the history so context is maintained
    session.history.push({
      role: "assistant",
      content: reply,
    });

    // Keep history to the last 20 messages to avoid token overuse
    if (session.history.length > 20) {
      session.history = session.history.slice(-20);
    }

    res.json({ reply });

  } catch (error) {
    console.error("Groq API error:", error.message);

    // Return a graceful fallback rather than exposing the error
    res.status(500).json({
      error:
        "I am having a bit of trouble connecting right now. Please try again in a moment, or contact Marcus directly at (404) 555-0192.",
    });
  }
});

// ── Health Check ──────────────────────────────────────────────────────────────

app.get("/health", (req, res) => {
  res.json({
    status: "running",
    agent: knowledge.agent.name,
    listings: knowledge.listings.length,
    sessions: Object.keys(sessions).length,
  });
});

// ── Start Server ──────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`\n Marcus Webb Real Estate — Chatbot Server`);
  console.log(` Running on http://localhost:${PORT}`);
  console.log(` Open index.html in your browser to start chatting\n`);

  if (!process.env.GROQ_API_KEY) {
    console.warn(
      " WARNING: GROQ_API_KEY is not set. Set it with:\n export GROQ_API_KEY=your_key_here\n"
    );
  }
});
