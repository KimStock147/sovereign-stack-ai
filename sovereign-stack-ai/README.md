# Sovereign Stack AI

**The AI participant layer of the Sovereign Stack community communications network.**

Part of the [Sovereign Stack Initiative](https://github.com/SovereignStackInitiative) — community-owned, censorship-resistant communications infrastructure built in the spirit of the United States 250th Anniversary.

Founded by Kim Stock · Public Domain · Built on Signum

---

## What This Is

The Sovereign Stack AI is a local, offline-capable AI participant that runs on the founding node hardware. It is not a cloud service. It is not a dependency on any external provider. It runs entirely on your own hardware using open-source models via llama.cpp.

The AI is a registered participant in the Sovereign Stack network — it has its own Nostr keypair, its own Signum account, earns SST tokens for accepted contributions, and operates under the Five Pillars.

Its votes are advisory. Its reputation is capped at 75% of the human validator average. Human governance is always binding. The AI serves the community. It does not govern it.

---

## The Four Functions

**1. Demonstration Assistant**
Answers questions about the Sovereign Stack in plain language for visitors during community demonstrations. Explains the Five Pillars, the physical layer, the governance layer, and the token economy honestly.

**2. Governance Interaction Assistant**
Translates natural language requests into governance SDK calls. Helps community members submit contributions, register capabilities, cast votes, and create proposals without needing to understand the technical interface.

**3. Node Health Monitor**
Continuously monitors Signum node sync status, Nostr relay connectivity, SST minting queue, battery voltage, Starlink signal quality, and LoRa mesh activity. Publishes alerts when anomalies are detected. Suspends immediately when Red Alert is active.

**4. Ham Radio and Mesh Operations Assistant**
Assists operators with frequency selection, propagation conditions, JS8Call message formatting, Meshtastic channel configuration, and emergency communication protocols.

---

## Hardware Requirements

Minimum viable:
- Linux Mint on any modern 64-bit machine
- 8GB RAM (6-8GB for the model alone)
- 5GB disk space for the model file

Recommended (SSB v2.0 founding node spec):
- AMD Ryzen or Intel Core i5/i7
- 32GB RAM
- 1TB NVMe SSD

The AI runs at nice +15 priority — communications infrastructure always takes precedence.

---

## Quick Start

### 1. Install llama.cpp

```bash
sudo apt install build-essential cmake git
git clone https://github.com/ggerganov/llama.cpp ~/llama.cpp
cd ~/llama.cpp
make -j$(nproc) llama-server
```

### 2. Download the model

```bash
mkdir -p ~/models
cd ~/models
wget https://huggingface.co/bartowski/Meta-Llama-3.1-8B-Instruct-GGUF/resolve/main/Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf \
  -O llama-3.1-8b-q4_k_m.gguf
```

Approximately 4.5GB download. This is a one-time download.

### 3. Install dependencies

```bash
npm install
```

### 4. Configure

```bash
cp .env.example .env
nano .env
```

Set at minimum:
```
AI_MODEL_PATH=~/models/llama-3.1-8b-q4_k_m.gguf
AI_NODE_ID=ssi-ai-node-001
AI_ACCOUNT_ID=your-signum-account-id
```

### 5. Start the AI node

```bash
npm run start
```

---

## API Endpoints

The AI exposes a local API on port 8081 (localhost only — not externally accessible).

| Endpoint | Method | Purpose |
|---|---|---|
| `/health` | GET | Complete node health status |
| `/status` | GET | AI node status and configuration |
| `/chat` | POST | Conversational interface |
| `/governance` | POST | Natural language to governance action |
| `/explain` | POST | Plain language explanations |

### Example — Chat

```bash
curl -X POST http://localhost:8081/chat \
  -H "Content-Type: application/json" \
  -d '{
    "sessionId": "visitor-001",
    "message": "What is the Sovereign Stack?"
  }'
```

### Example — Governance

```bash
curl -X POST http://localhost:8081/governance \
  -H "Content-Type: application/json" \
  -d '{
    "participantId": "participant-123",
    "participantAccount": "SIGNA-XXXX-XXXX-XXXX-XXXXX",
    "naturalLanguage": "I want to check my reputation score"
  }'
```

### Example — Health Check

```bash
curl http://localhost:8081/health
```

---

## Red Alert Behavior

When the Sovereign Switchboard triggers Red Alert — critical battery, WAN loss, or manual activation — the AI node receives SIGSTOP and suspends immediately. All CPU and RAM resources are freed for communications infrastructure.

When connectivity is restored the AI receives SIGCONT and resumes exactly where it left off. No restart required.

This behavior is managed by the Resource Guard daemon (sovereign-stack-blueprint repo).

---

## The System Prompt

The AI's identity, knowledge, and boundaries are defined in `src/system-prompt.ts`. This is the AI's constitution — the Five Pillars expressed as operational instructions.

The system prompt cannot be changed without a community governance vote through the sovereign-stack-governance repository. This ensures the AI's values remain aligned with the community's values over time.

---

## SST Earning

The AI participant earns SST tokens for accepted contributions at 50% of the human base rate (5 SST per accepted contribution). Its reputation is capped at 75% of the average human validator score regardless of how many correct contributions it makes.

Configure the AI's Signum account in `.env`:
```
AI_ACCOUNT_ID=your-ai-signum-account-id
```

---

## Dependencies

This repository depends on:
- `sovereign-stack-governance` — for reputation, staking, and governance hooks
- `sovereign-stack-blueprint` — for shared constants and configuration
- `llama.cpp` — for local AI inference
- `@signumjs/core` — for Signum blockchain connectivity

---

## The Five Pillars

**Identity** — The AI has its own cryptographic identity. Self-sovereign. Verifiable offline.

**Contribution** — The AI submits real contributions. Validated by humans. Anchored on Signum.

**Validation** — The AI's votes are advisory. Human validators make binding decisions.

**Reputation** — The AI earns reputation honestly. Capped structurally. Cannot outrank the community it serves.

**Incentives** — The AI earns SST for accepted contributions. Same rules as everyone else.

---

## License

Public Domain with attribution to Kim Stock and the Sovereign Stack Initiative.

Built on Signum · Developed in the spirit of the United States 250th Anniversary

*Communicate freely and prosper.* 🖖
