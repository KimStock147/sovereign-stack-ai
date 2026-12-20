# Sovereign Stack AI

**Experimental local AI-node prototype for the Sovereign Stack Initiative.**

This repository contains a local llama.cpp assistant, a basic health monitor, and an early governance-intent interface. It is not a production network participant and does not currently provide a complete identity, governance, staking, token, or communications integration.

The governing principle is firm: **AI may assist, but it cannot grant itself human authority or make binding decisions.**

## Current implementation status

| Area | Current status |
|---|---|
| Local llama.cpp inference | Startup prototype |
| Local chat and explanation | Implemented prototype |
| Basic Signum/Nostr health checks | Best-effort HTTP checks |
| Local operator authentication | Implemented for `/governance`; shared secret only |
| Human identity verification | Not implemented |
| Nostr key management / Signum identity binding | Not implemented |
| Governance write operations | Disabled; fail closed |
| Contributions, capabilities, disputes, voting, staking | Not implemented in this repository |
| SST minting / reward settlement | Not implemented in this repository |
| Red Alert inference suspension | Child-process control via SIGUSR1/SIGUSR2 |
| Community-governed prompt enforcement | Not implemented; prompt is application configuration |

Do not interpret a configured participant ID or Signum account as proof that a person is human. The local API credential authenticates possession of a node-operator secret only. It is not a decentralized identity credential.

## Four intended functions

1. **Demonstration assistant** — explain the project in plain language and distinguish working code from plans.
2. **Governance interaction assistant** — eventually translate human requests into verified SDK operations. At present, state-changing actions are deliberately disabled.
3. **Node health monitor** — perform best-effort checks against configured local services and write local alerts.
4. **Radio and mesh operations assistant** — provide operator information; it does not currently control radio hardware.

## Requirements

- Linux or another supported Node.js environment
- Node.js 18 or newer
- llama.cpp `llama-server`
- A compatible local GGUF model
- Dependencies installed with `npm install`

## Quick start

Install llama.cpp and obtain a compatible model using the upstream llama.cpp instructions. Then:

```bash
npm install
cp .env.example .env
```

Set `AI_MODEL_PATH`, `AI_NODE_ID`, and the local service URLs in `.env`. Start the node:

```bash
npm run start
```

The API binds to `127.0.0.1`; it is not intended to be exposed directly to the internet.

## Local governance API authentication

The `/governance` endpoint fails closed unless all three values are configured:

- `API_AUTH_TOKEN`: a random secret of at least 32 characters
- `HUMAN_PARTICIPANT_ID`: the node operator's configured participant label
- `HUMAN_SIGNUM_ACCOUNT_ID`: the operator's configured Signum account

Generate a token locally:

```bash
openssl rand -hex 32
```

Put the result in the local `.env` file only. Never commit it or paste it into an issue or chat. The client must send:

```http
Authorization: Bearer YOUR_LOCAL_API_TOKEN
Content-Type: application/json
```

The server ignores participant IDs, account IDs, participant types, and `confirmed` flags supplied in the request body. Identity fields come from local server configuration after the token check. This is a local operator access control, **not** cryptographic proof of human identity.

Example:

```bash
curl -X POST http://127.0.0.1:8081/governance \
  -H "Authorization: Bearer $API_AUTH_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"naturalLanguage":"Explain the Five Pillars"}'
```

Only read-only explanation and health intents are currently executable. Every other recognized action returns `not_implemented` and makes no governance or blockchain change. The model's own `requiresConfirmation` output is never treated as authorization.

## API endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/health` | GET | Best-effort local service health |
| `/status` | GET | Local process status |
| `/chat` | POST | Local conversational interface |
| `/governance` | POST | Authenticated, read-only intent interface; writes disabled |
| `/explain` | POST | Plain-language explanation |

## Red Alert process control

The Node.js API must remain alive to report status and coordinate recovery. Therefore, do **not** send SIGSTOP to the Node.js process. SIGSTOP cannot be caught by an application signal handler.

Instead, the node listens for catchable control signals:

- `SIGUSR1`: suspend the llama.cpp child process with SIGSTOP.
- `SIGUSR2`: resume the llama.cpp child process with SIGCONT.
- `SIGTERM`: request a graceful shutdown.

This stops inference CPU activity but does not free the child process's resident memory. A separate resource supervisor is still required for complete resource budgeting and hardware failover. The control signals must be sent by a trusted local supervisor; this repository does not yet authenticate a remote Red Alert command.

## Security boundaries and remaining work

Before enabling state-changing governance operations, integrate a verified identity provider and cryptographic proof of account control; bind Nostr and Signum identities explicitly; add a server-side action allowlist and independent confirmation challenge bound to the exact action, parameters, and authenticated principal; then add durable storage, transaction verification, replay protection, and tests.

The local system prompt is guidance for the model, not a security boundary. It cannot enforce governance rules by itself. Governance and identity rules must be enforced by code and the network protocol.

See [Security Boundaries](docs/SECURITY-BOUNDARIES.md) and the [AI Participant Guide](docs/AI-PARTICIPANT-GUIDE.md).

## License

Public Domain with attribution to Kim Stock and the Sovereign Stack Initiative.

*Communicate freely and prosper.* 🖖
