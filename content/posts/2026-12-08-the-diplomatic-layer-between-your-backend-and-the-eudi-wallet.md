---
outdated: false
showInBlog: true
title: "The Diplomatic Layer Between Your Backend and the EUDI Wallet"
date: 2026-12-08
author: azeez
excerpt: "By the end of 2027, banks, telecoms and large online platforms must accept the EUDI Wallet. EUDIPLO is open-source middleware that handles OpenID4VCI, OpenID4VP and credential formats for you, so your backend talks to wallets through one plain JSON API while you keep your keys and your data."
categories: [Open Elements, Open-Source, Digital Trust, Wallets, Credentials]
preview_image: "/posts/preview-images/eudi-wallet-blue.svg"
---

# The Diplomatic Layer Between Your Backend and the EUDI Wallet

For years, proving identity online has worked the same way. A bank asks for a photo of your ID card. A shop asks you to tick a box that says you're over 18. A rental platform sends you into a video call. Each service collects more than it needs, checks less than it should, and stores the rest somewhere it would rather not.

The European Digital Identity (EUDI) Wallet replaces that with something better. Your identity sits on your phone as a verifiable credential, issued by your Member State. When a service asks a question, such as "Is this person over 18?", the wallet answers exactly that question, cryptographically signed, and nothing more.

That future has a date attached. eIDAS 2.0 requires every Member State to offer at least one EUDI Wallet by the end of 2026. By the end of 2027, banks, telecoms, transport, energy, health, education, and very large online platforms must accept it when users choose to use it.

Meeting that deadline takes more than adding a QR code to a login page. It means implementing OpenID4VCI and OpenID4VP, SD-JWT VC and mdoc, trust lists, status lists, device binding, and encrypted responses. Then it means keeping up as the specifications move.

From the outside, a wallet age check looks simple: scan a code, tap approve, done. Behind that interaction, however, are [14 protocol steps](https://eudiplo.dev/#how). Issuing a credential takes 18.

This article introduces [EUDIPLO](https://eudiplo.dev), the open-source middleware that runs those steps for you: what it is, how it works, the design decisions behind it, and how to get started.

## The Problem It Solves

Every organization joining the EUDI Wallet ecosystem faces the same choice:

1. **Build it yourself:** Full control, but you're assembling protocol libraries that may not exist for your stack, testing them against conformance suites, and rewriting them every time a specification changes.
2. **Rent a closed identity platform:** Fast to start, but the vendor's cloud decrypts every answer your users send, usually holds your keys, and charges per transaction. Switching later is expensive.
3. **Run middleware you control:** Someone else maintains the protocols. You keep the keys, the data, and the infrastructure.

EUDIPLO is the third option. It sits between your backend and your users' wallets, speaks every wallet-facing protocol, and gives your application a plain JSON API.

## How It Works: One API Call

Here's an age check, from your backend's point of view.

First, get a token with your API client's credentials. Then ask the wallet for proof of age:

```bash
curl -s -X POST https://eudiplo.example.com/api/verifier/offer \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "response_type": "uri", "requestId": "age-over-18" }'
```

EUDIPLO returns two wallet links and a session ID:

```json
{
  "uri": "openid4vp://?client_id=x509_hash%3A…&request_uri=https%3A%2F%2Feudiplo.example.com%2Fpresentations%2F…%2Foid4vp%2Frequest&request_uri_method=get",
  "crossDeviceUri": "openid4vp://?client_id=x509_hash%3A…&request_uri=https%3A%2F%2Feudiplo.example.com%2Fpresentations%2F…%2Foid4vp%2Frequest%2Fno-redirect&request_uri_method=get",
  "session": "0b6f3a8e-6d0c-4b8e…"
}
```

Show `crossDeviceUri` as a QR code, or open `uri` directly when the wallet is on the same phone. Either link only tells the wallet where to fetch the signed request. The session ID stays on your backend, and the wallet never sees it.

The user scans, approves, and your backend receives one clean result:

```json
{
  "status": "completed",
  "session": "0b6f3a8e-6d0c-4b8e…",
  "credentials": [{
    "id": "pid",
    "values": [{
      "vct": "urn:eudi:pid:1",
      "age_equal_or_over": { "18": true }
    }]
  }]
}
```

That's the whole integration. No name. No birth date. Just the answer to the question you asked.

![Your backend calls EUDIPLO through a JSON API; EUDIPLO talks to the user's wallet over OpenID4VP or OpenID4VCI, receives an encrypted response, and returns the result by webhook, SSE or polling](/posts/2026-12-08-the-diplomatic-layer-between-your-backend-and-the-eudi-wallet/eudiplo-flow.svg)

Issuing works the same way. One call to `POST /api/issuer/offer` with the claims from your own system, such as an HR database or a membership list, and EUDIPLO delivers the credential to the wallet.

### What Happens Below the Waterline

That single call to verify an age triggers [14 protocol](https://eudiplo.dev/#how) steps your code never sees. They fall into four stages:

1. **Build and sign the request:** A DCQL query from your configuration, signed with your access certificate and a fresh nonce, with your registration certificate attached so the wallet can show who's asking and why.
2. **Receive the answer:** Encrypted responses only, with the wallet-facing ID kept separate from your session.
3. **Verify the credential:** The issuer's signature, every disclosed claim against its digest, device binding, the issuer against your trust list, and revocation status.
4.  **Deliver the result:** A session record for audit, then one JSON result to your backend.

Issuance adds wallet attestation, DPoP-bound tokens, key attestation, a status list entry for later revocation, selective disclosure, and signing in your HSM or KMS.

You don't build these steps, test them, or rewrite them when the specifications change.

## Design Decision 1: Self-Hosted, Not SaaS

Here's the decision that shapes everything else about EUDIPLO.

> **The Principle:** What users share from their wallets should reach your systems and nobody else's.

EUDIPLO is software you run, not a service you rent. That has three concrete consequences:

1. **Personal data stays with you:** The wallet encrypts its answer to a key your instance creates for that one request. It's decrypted on your server, then deleted or anonymized after a retention period you set: 24 hours by default.
2. **Signing keys live in your HSM:** Keys can be generated as non-exportable in an HSM over PKCS#11, AWS KMS, or HashiCorp Vault. Every signature happens inside.
3. **Nothing phones home:** No analytics, license checks, or update checks. Traces and metrics go only to an OpenTelemetry collector you run, or nowhere at all.

**Trade-off:** You operate it. EUDIPLO runs as one backend container, with optional PostgreSQL, S3-compatible storage, and an external key store. That's infrastructure your team owns, patches, and monitors.

## Design Decision 2: Multi-Tenant From the Start

> **The Principle:** One installation should be able to serve many organizations, with the same privacy guarantees for each.

Hosting companies, identity providers, and public IT service centers can run one EUDIPLO installation for many customers. Each tenant has its own keys, certificates, trust lists, configurations, API clients, and retention period. For example, three tenants on one installation could look like this:

| Tenant | Signing keys | Retention (`ttlSeconds` / `cleanupMode`) |
| --- | --- | --- |
| shop.example | Its own keys | Deleted after 1 hour (`3600` / `full`) |
| bank.example | In the bank's HSM | Deleted after 24 hours (`86400` / `full`) |
| city.example | Its own keys | Anonymized after 7 days (`604800` / `anonymize`) |

This isn't theoretical. [espuni](https://age.dev/Register) runs age verification as a service for online platforms this way.

## Design Decision 3: Any Stack, Any Delivery Model

> **The Principle:** Your backend shouldn't have to change languages, frameworks, or architecture to talk to a wallet.

EUDIPLO integrates over HTTP. Every instance serves an OpenAPI 3.1 description, so you can call it from any language or generate a client. If you work in TypeScript, the SDK reduces an issuance to a few lines:

```ts
import { EudiploClient } from '@eudiplo/sdk-core';

const eudiplo = new EudiploClient({ baseUrl, clientId, clientSecret });

const offer = await eudiplo.createIssuanceOffer({
  credentialConfigurationIds: ['employee-id'],
  claims: {
    'employee-id': { given_name: 'Lena', employee_no: 'E-4711' },
  },
});

showQrCode(offer.uri);
await eudiplo.waitForSession(offer.sessionId);
```

Results reach your backend however suits it: a webhook, server-sent events, or polling. With server-sent events, your backend subscribes to the session and receives each status change as it happens:

```bash
curl -N https://eudiplo.example.com/api/session/$SESSION/events \
  -H "Authorization: Bearer $TOKEN"
```

```text
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"active","updatedAt":"2026-12-08T10:15:02Z"}
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"fetched","updatedAt":"2026-12-08T10:15:09Z"}
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"completed","updatedAt":"2026-12-08T10:15:14Z"}
```

The stream ends once the session is completed, failed, or expired. Then `GET /api/session/$SESSION` returns the result shown earlier. If you'd rather poll, call that same endpoint every second or two until the status changes.

It isn't API-only, either. A [web client](https://eudiplo.dev) runs next to EUDIPLO on your servers, so your team can configure credentials and verification requests, test them with a real wallet, and follow every session without writing code. Everything the web client does is also available through the API and a [CLI](https://docs.eudiplo.dev/operate/cli).

## Design Decision 4: Standards First, Tested Continuously

> **The Principle:** A wallet integration is only as good as its interoperability.

Every change to EUDIPLO runs against the OpenID Foundation conformance suite for OpenID4VCI and OpenID4VP. It supports:

- **Protocols:** OpenID4VCI 1.0, OpenID4VP 1.0, DCQL, PAR, PKCE, DPoP, and the Digital Credentials API
- **Credential formats:** SD-JWT VC and ISO 18013-5 mdoc
- **Trust and revocation:** ETSI TS 119 602 trust lists and Token Status List

And it's tested with real wallets: the [EU Reference Wallet](https://github.com/eu-digital-identity-wallet), [Paradym](https://paradym.id), [Multipaz](https://developer.multipaz.org), and the [EU Age Verification app](https://ageverification.dev).

## What Teams Build With It

| Use case | Who | What EUDIPLO does |
| --- | --- | --- |
| Age verification | Online platforms, shops | Asks for "over 18" and nothing else |
| Customer onboarding | Banks, insurers, telecoms | Fills in sign-up and KYC forms from the Member State's Personal ID |
| Your own credentials | Employers, universities, associations | Issues employee IDs, student cards, memberships, or tickets |
| Interoperability testing | Wallet makers, national programs | Provides a conformant issuer and verifier with real certificates |

## Who Runs It Today

EUDIPLO isn't a prototype. It powers the [EUDI Wallet Playground](https://playground.eudi-wallet.org), where the German EUDI ecosystem tests wallets and their interoperability, and espuni's multi-tenant age verification service.

It's also what we built our own [EUDI Wallet demo suite](https://eudi.solutions) on. Three demos, one wallet:

1. [**Demo Government**](https://gov.eudi.solutions/) issues a test identity.
2. [**Neon Nights**](https://neon-nights.eudi.solutions/) checks that a guest is over 18 and learns nothing else.
3. [**The Pearls**](https://pearls.eudi.solutions/) receives a guest's identity and issues the booking back into the wallet.

## Why Now

![eIDAS 2.0 milestones: May 2024 enters into force; Dec 2024 first implementing acts; end of 2026 every Member State offers an EUDI Wallet; end of 2027 regulated sectors and very large platforms must accept it](/posts/2026-12-08-the-diplomatic-layer-between-your-backend-and-the-eudi-wallet/eidas-milestones.svg)

The dates are set. Services that rely on identity have to be ready to accept the wallet, and the protocols they need are already complex and still evolving.

## Getting Started

> The demo runs on Docker Compose, so make sure Docker is installed and running first.

On Linux or macOS, install the CLI and start a demo deployment:

```bash
curl -fsSL https://eudiplo.dev/install.sh | bash
eudiplo demo
```

On Windows, or if you already have Node.js 22.12 or later, run `npx @eudiplo/cli demo` instead.

The demo starts the API at `http://localhost:3000` and the web client at `http://localhost:4200`, with sample data to explore. 

When you're ready to build, the [cookbook](https://docs.eudiplo.dev) walks you through installing EUDIPLO, issuing a credential to the wallet on your phone, and verifying it.

## Is EUDIPLO Right for You?

1. **You need to accept or issue EUDI Wallet credentials:** That's exactly what it does, and only that.
2. **You want to keep your users' data and your keys:** Self-hosting is the default, not an upgrade.
3. **You serve many organizations:** Multi-tenancy is built in.
4. **Your backend isn't TypeScript:** Plain HTTP and OpenAPI work from any stack.
5. **You'd rather not run infrastructure at all:** Then you'll need someone to run it for you, or a different approach.

## What's Next

EUDIPLO is open source under the Apache 2.0 license, hosted by [LF Decentralized Trust](https://www.lfdecentralizedtrust.org), and developed in the open. There are no license fees, no per-transaction pricing, and no lock-in.

It's not the only way to integrate with the EUDI Wallet. But it's a way that keeps your data on your servers, your keys in your HSM, and the protocol work off your roadmap.

Try the demos at [eudi.solutions](https://eudi.solutions), read the docs at [docs.eudiplo.dev](https://docs.eudiplo.dev), or join the community on [Discord](https://discord.gg/5Q4bgBQABa). And if you're planning a production integration, [Support & Care for EUDIPLO](/eudiplo) offers support, integration, and further development from active contributors to the project.
