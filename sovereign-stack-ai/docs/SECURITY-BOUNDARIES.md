# Security Boundaries and Remediation

## Implemented in this hardening branch

- `/governance` requires a bearer token configured only on the node.
- The token must be at least 32 characters and is compared using a constant-time byte comparison.
- The participant ID and Signum account are loaded from server-side environment settings. Client-supplied identity, account, type, and confirmation fields are ignored.
- The authenticated principal is explicitly labelled `local-operator-credential`; this is not a claim of verified humanity or proof of Signum account ownership.
- Only read-only `EXPLAIN` and `CHECK_HEALTH` intents can execute. All state-changing or otherwise unsupported intents fail closed with `not_implemented`.
- The API does not use the model's `requiresConfirmation` field as an authorization decision.
- Wildcard CORS has been removed. The API binds to loopback.
- Red Alert uses catchable SIGUSR1/SIGUSR2 handlers to suspend/resume the llama.cpp child process while keeping the Node.js API alive.
- Health output explicitly reports that SST ledger integration is unavailable in this repository.

## Required configuration

Set these values in the local, untracked `.env` file:

```dotenv
API_AUTH_TOKEN=<at-least-32-random-characters>
HUMAN_PARTICIPANT_ID=<operator-participant-label>
HUMAN_SIGNUM_ACCOUNT_ID=<operator-signum-account-id>
```

Generate the token on the node with `openssl rand -hex 32`. Never commit the real token. Rotate it if exposed.

## Important limits

The bearer token proves possession of a local secret only. It does not establish that the caller is a human, authenticate a Nostr key, or prove control of the Signum account. The configured identity fields are operator-supplied labels.

The current repository has no verified identity provider, no cryptographic Nostr-to-Signum binding, no production governance SDK integration, and no independently enforced confirmation ceremony for state-changing actions. For that reason, state-changing governance operations remain disabled. Do not expose this local API to the public internet.

SIGUSR1/SIGUSR2 control only the llama.cpp child process. SIGSTOP suspends execution but does not release resident memory. Full resource isolation requires an independently managed supervisor and OS-level resource controls.

The system prompt is model guidance, not an enforcement boundary. A production implementation must enforce policy in trusted code and the authoritative protocol.

## Before enabling writes

1. Add cryptographic challenge-response for participant identity and Signum account control.
2. Define and verify the Nostr public-key ↔ Signum account binding, including rotation and recovery.
3. Implement a server-side action allowlist; never accept action authority from model output.
4. Issue a one-time, expiring confirmation challenge bound to the authenticated human, exact action, canonical parameters, and nonce. Verify it server-side and prevent replay.
5. Integrate the actual governance SDK and durable state store.
6. Verify every on-chain transaction and record its confirmed transaction ID; distinguish proposed, submitted, confirmed, failed, and unavailable.
7. Add tests for authorization, spoofed identity, confirmation replay, AI/human separation, and Red Alert supervision.
8. Perform build, integration, and security testing before production use.
