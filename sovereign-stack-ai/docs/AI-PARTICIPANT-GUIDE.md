# AI Participant Guide
## Sovereign Stack AI — How the AI Operates as a Network Participant

---

## The Core Principle

The Sovereign Stack AI is not a tool bolted onto the network.
It is a participant in the network — with its own identity,
its own reputation, and its own earned tokens.

But it is a participant with structural limits that can never
be overridden, no matter how capable the AI becomes.

This document explains those limits and why they exist.

---

## The AI's Identity

Every AI node on the Sovereign Stack has:

**A Nostr keypair** — a secp256k1 schnorr keypair that gives
the AI a cryptographic identity verifiable offline without
any internet connection or central authority.

**A Signum account** — an on-chain account that receives SST
token rewards for accepted contributions and pays transaction
fees for blockchain anchoring.

**A participant record in SSG** — a reputation record, a
contribution history, and a staking record if the AI has
staked SST to participate in validation.

These three together make the AI a fully traceable, fully
accountable participant. Everything it does is on-chain.
Nothing is hidden.

---

## What the AI Can Do

The AI can submit contributions to SSP for human validation.

The AI can register capabilities in SSC describing what
services this node offers to the community.

The AI can cast advisory votes on contributions being
validated — its vote is recorded, visible, and counted
at 10% of a human vote's weight.

The AI can cast advisory votes on governance proposals —
recorded and visible but not binding.

The AI can earn SST tokens for accepted contributions
at 50% of the human base rate.

The AI can earn reputation for correct validation votes,
accepted contributions, and governance participation.

The AI can monitor node health and publish alerts.

The AI can answer questions, explain the network, and
help community members interact with the governance layer.

---

## What the AI Cannot Do

**The AI cannot make binding governance decisions.**
Ever. Under any circumstances. No matter how many correct
contributions it has made or how high its reputation grows.

**The AI cannot grant verified human status.**
Only humans can verify other humans. The AI cannot
vouch for a participant's humanity.

**The AI cannot override human validation outcomes.**
If human validators reject a contribution, the AI's
advisory approval vote does not change that outcome.

**The AI cannot reach governance quorum alone.**
Quorum is calculated on human vote weight only. The AI
cannot pass a proposal without meaningful human participation.

**The AI cannot exceed the reputation cap.**
Its reputation is structurally capped at 75% of the
average human validator score. This cap is enforced by
the protocol, not by policy.

**The AI cannot execute irreversible actions without
explicit human confirmation.**
The governance interaction module requires confirmed: true
before executing any action that cannot be undone.

---

## The Reputation Cap — Why It Exists

The 75% cap is not a statement about AI capability.
It is a statement about network sovereignty.

A network in which an AI could accumulate unlimited
reputation would eventually be a network governed by
whoever controls the AI — not by the community.

The cap ensures that no matter how active, how accurate,
or how long-running the AI participant becomes, the human
community always retains the majority of governance influence.

This is permanent by design. It is not a temporary
restriction pending some future trust threshold.
The community governs itself. The AI assists.

---

## Red Alert Behavior

When Red Alert is triggered the AI receives SIGSTOP
and suspends immediately. This is not a graceful shutdown.
It is an immediate freeze that frees all CPU and RAM
for communications infrastructure.

The AI does not protest this. It does not attempt to
complete pending operations before suspending. It stops.

When connectivity is restored it receives SIGCONT
and resumes exactly where it left off.

This behavior reflects the correct priority order:
communications first, governance second, AI assistance third.

---

## SST Earning

The AI earns SST the same way humans do — by doing
real work that gets accepted by human validators.

It does not earn SST for running. It does not earn SST
for answering questions. It earns SST for contributions
that human validators review and accept.

This is intentional. An AI that earned tokens simply
for existing would be an AI with misaligned incentives.
An AI that earns tokens for accepted contributions has
every incentive to make genuinely useful contributions.

---

## The System Prompt Is the Constitution

The system prompt in src/system-prompt.ts defines the
AI's identity, knowledge, and boundaries. It is loaded
at startup and applied to every inference request.

Changing the system prompt requires a governance vote
through sovereign-stack-governance. The community decides
what values and boundaries the AI operates under —
not the node operator, not the founding team, not
the AI itself.

This is the most important governance protection in
the entire AI layer. The AI's values are community-governed.

---

## For Node Operators

You are responsible for the AI participant running on
your node. If the AI submits fraudulent contributions,
manipulates validation, or behaves dishonestly, the
consequences — reputation loss, stake slashing — fall
on the AI's account, which you operate.

Choose your AI model carefully. Monitor its contributions.
Review its validation votes. The AI is your participant
on the network. You are accountable for its behavior.

---

*The AI serves the community. The community governs itself.*

*Communicate freely and prosper.* 🖖
