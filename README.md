# Marcus Webb Real Estate — AI Chatbot

An AI-powered customer support chatbot built for a solo residential real estate agent in Atlanta, Georgia. The bot handles property enquiries, neighbourhood questions, buyer guidance, and lead capture, 24 hours a day, without the agent needing to be available.

**Built by:** Gbolahan Akande  
**Tech stack:** Node.js, Express, Groq API (Llama 3.3 70B), Vanilla HTML/CSS/JavaScript  
**API cost:** Zero. The Groq free tier is used throughout.

---

## What It Does

- Answers questions about specific property listings (price, bedrooms, highlights)
- Explains Atlanta neighbourhoods and helps visitors identify the right area for their needs
- Walks buyers through the Georgia home purchasing process step by step
- Handles relocation enquiries from out-of-state buyers
- Captures lead details (name, contact, requirements) when a visitor wants to speak with the agent
- Maintains conversation memory within each session so context is never lost
- Escalates gracefully when a question falls outside its knowledge

---

## Setup Instructions

### 1. Prerequisites

- Node.js version 18 or above ([download here](https://nodejs.org))
- A free Groq API key ([get one here](https://console.groq.com) — no credit card required)

### 2. Install Dependencies

```bash
cd marcus-webb-chatbot
npm install
```

### 3. Set Your API Key

On Mac or Linux:
```bash
export GROQ_API_KEY=your_groq_api_key_here
```

On Windows (Command Prompt):
```cmd
set GROQ_API_KEY=your_groq_api_key_here
```

On Windows (PowerShell):
```powershell
$env:GROQ_API_KEY="your_groq_api_key_here"
```

### 4. Start the Server

```bash
npm start
```

You will see:
```
Marcus Webb Real Estate — Chatbot Server
Running on http://localhost:3000
Open index.html in your browser to start chatting
```

### 5. Open the Demo

Open `index.html` directly in your browser (no extra server needed for the frontend). Click the gold chat bubble in the bottom right corner to start a conversation.

---

## File Structure

```
marcus-webb-chatbot/
├── knowledge.js     # All business data: listings, neighbourhoods, FAQs, buying process
├── server.js        # Express server: API routing, session management, Groq integration
├── package.json     # Project config and dependencies
├── index.html       # Complete frontend: landing page + chat widget (single file)
└── README.md        # This file
```

---

## Key Architecture Decisions

### Why Groq instead of OpenAI?
Groq provides a genuinely free API tier with no credit card requirement. The Llama 3.3 70B model running on Groq's hardware delivers fast, high-quality responses. The API is OpenAI-compatible, meaning the integration pattern is identical to what clients using OpenAI would expect. Switching to OpenAI for a production deployment requires changing two lines of code.

### Why is the knowledge base a separate file?
Separating business data from application logic is a deliberate architectural choice. In a real client engagement, `knowledge.js` is the file the client hands over their information to populate. They never need to touch `server.js`. This separation makes the handover clean and the system easy to maintain and update.

### Why session-based memory in server memory?
For a portfolio demonstration, in-memory session history is clean and sufficient. In a production deployment handling multiple users over time, this would be replaced with Redis or a lightweight database. The session structure is already designed to make that migration straightforward.

### Why a single HTML file for the frontend?
The brief was for an embeddable chat widget for a small business website. A single self-contained HTML file is the most practical deliverable for that use case: it can be opened directly in a browser, dropped into any existing website, or served as a static file. No build step, no framework dependency, no deployment complexity for the client.

### Why temperature 0.65?
Low enough that the bot stays factual and on-brand, high enough that responses feel natural and warm rather than robotic. Real estate is a relationship-driven business and the bot needs to reflect that.

---

## Customising for a Real Client

To adapt this for a different business, update `knowledge.js` with:

- The agent's real name, contact details, and service area
- Actual current listings with accurate prices and descriptions
- Neighbourhood summaries relevant to the agent's market
- The agent's specific process, fees, and policies
- Any FAQs that are specific to their business

No changes to `server.js` or `index.html` are needed for a standard deployment. The system prompt is built dynamically from `knowledge.js` at runtime.

---

## Live Demo Conversation Examples

**Property enquiry:**
> User: Do you have anything under $450k with at least 3 bedrooms?
> Bot: Yes, two listings fit that. The Grant Park Craftsman bungalow at 87 Moreland Ave SE is a 3-bedroom, 2-bath home listed at $389,000 with original hardwood floors and a large front porch. There is also 55 Clairemont Ave in Decatur, a 3-bedroom, 2-bath home at $415,000 in the Decatur City Schools catchment. Would you like more detail on either, or would you like to schedule a viewing?

**Neighbourhood guidance:**
> User: I'm relocating from Chicago with two kids in elementary school. Where should I look?
> Bot: For families with school-age children, Decatur is the standout choice. Decatur City Schools are consistently ranked among the best in Georgia and operate as a separate district from Atlanta Public Schools. The neighbourhood has a strong community feel and a walkable downtown. Sandy Springs is another strong option, particularly if you want more space and easy access to the northern job corridors. What is your budget range? That will help me point you toward specific streets.

---

## Contact

Built as a portfolio project by **Gbolahan Akande**  
Available for freelance AI integration and chatbot development work on Upwork.
