# AI Participant Guide
## Sovereign Stack AI — intended role and current limits

### Core principle

The Sovereign Stack AI is intended to participate as an AI-identified network member, but it is never a human authority. It cannot verify people, make binding decisions, change its own constitutional limits, or bypass authenticated human authorization.

This guide distinguishes the intended design from what this repository currently implements.

### Identity: intended design vs. current code

The intended architecture calls for a distinct AI identity, a Signum account, and a verifiable binding between identity systems.

**Current repository status:** this code configures a local AI node ID and can read an operator-configured Signum account label. It does not generate or manage a Nostr keypair, prove control of a Signum account, bind those identities cryptographically, or publish an authoritative SSG participant record. A configured ID is not proof of identity.

### What this repository currently does

- Starts a local llama.cpp inference process.
- Provides local chat and explanation endpoints.
- Performs best-effort HTTP health checks for configured services.
- Writes health alerts to a local log.
- Requires a local operator bearer credential before accepting a governance-intent request.
- Allows only read-only explanation and health actions through the governance-intent executor.

### What is deliberately disabled or not implemented

The following actions are recognized as possible future intents but are **not executable** in this repository:

- Submit contributions
- Register capabilities
- Cast governance or validation votes
- Create proposals
- File disputes
- Stake or withdraw SST
- Mint or transfer SST
- Change governance-approved system prompts

Requests for these actions return `not_implemented`. They do not alter governance state or submit blockchain transactions.

### Human sovereignty and authorization

The local API credential is an access-control secret for the node operator. The participant label and Signum account are loaded from server-side environment configuration; client-supplied identity fields and `confirmed` flags are ignored.

This protects the API from trusting identity claims in arbitrary request bodies, but it does **not** prove that the credential holder is a human or prove control of the configured Signum account. A production implementation needs an external identity-verification and cryptographic challenge-response mechanism.

The model's parsed intent and its `requiresConfirmation` field are untrusted suggestions. They never authorize a write operation. State-changing actions remain disabled until a server-side confirmation flow binds the exact action and parameters to an authenticated human principal and independently verifies that confirmation.

### Reputation, governance, and SST

The 75% AI reputation cap, advisory voting, contribution rewards, staking, and slashing are design goals documented elsewhere in the Sovereign Stack. This repository does not independently enforce those network rules. Enforcement must occur in the authoritative governance/protocol layer, not in a system prompt or local display.

### Red Alert

The Node.js API must remain responsive for health reporting and recovery. SIGSTOP cannot be caught by an application handler, so the node uses:

- `SIGUSR1` to stop the llama.cpp child process.
- `SIGUSR2` to resume the llama.cpp child process.

This stops inference execution but does not release the child's resident memory. It is not a substitute for a privileged resource supervisor, cgroup limits, or hardware-level power management. The local supervisor that sends these signals must be trusted.

### System prompt and governance

`src/system-prompt.ts` is loaded as model guidance. It is not a security boundary and is not currently protected by an enforced governance-vote mechanism. A future design should use versioned policy artifacts, community-approved hashes, signed releases, and runtime verification.

### For node operators

Keep the API bound to loopback. Generate a unique random `API_AUTH_TOKEN`, store it only in the local `.env`, and never commit it. Do not expose this development API to the public internet. Do not claim that the node is a fully registered, cryptographically verified network participant until the missing identity and protocol integrations exist.

*The AI serves the community. The community governs itself.*

*Communicate freely and prosper.* 🖖
