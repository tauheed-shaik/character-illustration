# Procedural Character Illustration and AI-Assisted Design Generation Platform (v3.8)

Build a full-stack MERN AI-powered creative platform that allows users to generate, customize, and manage procedural character illustrations and AI-assisted design assets using intelligent generation models and automation tools.

## Project Description

A digital creative design platform that enables users to generate procedural character illustrations and custom artwork using AI-assisted design generation techniques. The platform combines algorithmic character creation, design customization tools, asset management, and AI design assistance to streamline creative workflows.

The system focuses on scalable design generation, automated variation creation, and AI-powered artistic suggestions.

## 🚀 Recent Upgrades (v3.8)

- **High-Fidelity 3D Engine**: Integrated `three.js` with custom geometry for Trench Coats, Utility Vests, and complex hair styles.
- **Neural Vision v2**: Real-time streaming image generation using SSE (Server-Sent Events) with smart fallback engines.
- **Ocular Shape Library**: 6+ reactive eye styles (Robotic, Focused, Tired, Sparkle) synced across 2D/3D.
- **Exfiltration System**: One-click "Data Exfiltration" (Download) for both high-res PNG and raw SVG source.
- **Admin Intelligence Center**: Real-time telemetry dashboard with live system metrics and content moderation streams.

## ## Features

### Core MVP
- **User Authentication**: JWT-based login/signup with session-aware redundancy guards.
- **Procedural Character Generator**: Real-time high-fidelity engine with 15+ configurable traits.
- **AI Design Intelligence**: 
  - **Concept Lab**: Multi-engine AI synthesis (Turbo/Flux/Magic).
  - **Neural Archive**: Persistence and version control for AI assets.
- **Asset Management**: Full version history with MongoDB persistence.
- **Multi-Format Export**: One-click download for SVG and PNG.
- **Admin Command Center**: 
  - **L7 Clearance Dashboard**: Live monitoring of user growth and AI OPS.
  - **Asset Purge Tools**: Direct moderation of the design ecosystem.

## ## API Test Results (FEBRUARY 2026)

The platform has been verified against a comprehensive end-to-end test suite:

| Endpoint | Method | Result | Details |
| :--- | :--- | :--- | :--- |
| `/` | GET | ✅ PASS | API Online |
| `/api/auth/register` | POST | ✅ PASS | Created User |
| `/api/auth/login` | POST | ✅ PASS | JWT Issued |
| `/api/designs` | POST | ✅ PASS | Design Committed |
| `/api/designs` | GET | ✅ PASS | Design Stream Loaded |
| `/api/ai/suggest` | POST | ✅ PASS | Neural Suggestion Received |
| `/api/ai/generate-image` | POST | ✅ PASS | Image Synthesis Complete |
| `/api/free/models` | GET | ✅ PASS | Multi-Engine Registry |
| `/api/admin/analytics` | GET | ✅ PASS | Systems Intelligence Online |
| `/api/designs/:id` | DELETE | ✅ PASS | Design Purged |

## ## Environment Configuration

Create a `.env` file in `backend/` with the following variables:

```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.texample.mongodb.net/procedural_character_platform
JWT_SECRET=<your_jwt_secret>
GROK_API_KEY=<your_grok_api_key>
GROK_MODEL=meta-llama/llama-4-scout-17b-16e-instruct
GROK_MODEL_CUSTOM=meta-llama/llama-4-scout-17b-16e-instruct
GROK_ENDPOINT=https://api.groq.com/openai/v1/chat/completions
ADMIN_EMAIL=admin@procedural.com
ADMIN_PASSWORD=admin
PORT=5000
CORS_ORIGIN=http://localhost:5173
```

## ## Setup & Running

### 1. Backend
```bash
cd backend
npm install
npm start
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the application.

## ## Admin Access
- **Portal**: `/admin`
- **Email**: `admin@procedural.com`
- **Password**: `admin`
