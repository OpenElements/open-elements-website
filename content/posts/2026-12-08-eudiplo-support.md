---
outdated: false
showInBlog: true
title: "Open Elements launches Support & Care for EUDIPLO"
date: 2026-12-08
author: hendrik
excerpt: "Open Elements is one of the first European service providers to offer professional support for EUDIPLO – the open-source middleware that implements the European Digital Identity Wallet (EUDI) on the server side."
categories: [Open Elements, Open-Source, Digital Trust, EUDIPLO]
preview_image: "/posts/preview-images/wallet-green.svg"
---

Open Elements is one of the first European companies to commit to the open-source EUDIPLO project and to provide professional
services for it. The project is an open-source middleware that implements the European Digital Identity Wallet (EUDI),
as set out in the eIDAS 2.0 Regulation (EU 2024/1183), on the server side.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/open-elements-eudiplo.svg" width="70%" showCaption="false" alt="Open Elements + EUDIPLO">}}

As part of the ['Support & Care for EUDIPLO' programme](/eudiplo), we offer technical support for the roll-out and
integration of EUDIPLO into applications used by organisations that wish to, or are required to, implement EUDI in
future. As with our other core 'Support & Care' business focusing on critical Java open-source technologies, with
EUDIPLO we promote open source, open standards and digital sovereignty – without vendor lock-in, but in accordance with
the principle that anyone who makes money from open source must demonstrably give something back to the relevant
project.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-wallet-flow.svg" width="80%" showCaption="true" alt="A person shares credentials from their wallet with an enterprise application via a middleware">}}

## Why EUDI?

Under the [eIDAS 2.0 Regulation](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1183), companies in
certain sectors will be required to link a European digital identity wallet to their applications from the end of 2027.
This will enable EU citizens to store their identity documents and other digital credentials – such as driving
licences, certificates, proof of employment and bank details – and present them as required. The EU regulation focuses
on four key areas:

- In the interests of data sovereignty, citizens should be able to decide which data they share.
- EUDI solutions ensure end-to-end encryption in accordance with EU standards.
- They are designed to enable efficient and rapid identification without a great deal of red tape.
- Standardised solutions will be provided across all EU Member States.

Sectors affected by the regulation include banks, mobile phone operators, transport companies, energy suppliers,
hospitals, universities and very large online platforms. In Germany, the digital wallet overseen by the
Bundesministerium für Digitales und Staatsmodernisierung (BMDS) will be available from January 2027 under the name
['d-you'](https://d-you.gov.de/en).

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-europe.svg" width="80%" showCaption="true" alt="People across Europe using their EUDI wallet on their smartphones">}}

## What is EUDIPLO?

The EUDI wallet requirement is therefore just around the corner – and with it come new challenges for all companies
obliged to comply with the aforementioned regulation. This will require software that enables organisations to
securely retrieve credentials from the wallet or issue their own credentials in future.

Fortunately, however, there is already an open-source solution (Apache 2.0 License) developed for this purpose:
[EUDIPLO](https://eudiplo.dev/). It is an open and vendor-neutral middleware layer between enterprise applications and
users' EUDI wallets, which was developed as part of the d-you project. EUDIPLO has now found a neutral home as a
[project of LF Decentralized Trust (LFDT)](https://openwallet.foundation/projects/eudiplo/) under the umbrella of the
Linux Foundation, one of the most important international open-source foundations.

EUDIPLO has two key tasks:

- **Verification:** The application makes an API request, for example, "Is the person over 18?". EUDIPLO handles the
  entire exchange with the wallet, checks signatures, trust lists and revocations, and returns a clean result.
- **Issuance:** With a single call, an organisation can issue its own credentials to the wallet, such as an employee ID
  card or a certificate.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudiplo-architecture-en.svg" width="100%" showCaption="true" alt="EUDIPLO architecture: from the EUDI wallet to your enterprise service">}}

Information relating to communications with and from the wallet is encrypted in accordance with data protection
regulations and is only decrypted on your own servers. Data is deleted after a configurable period, without any
analytics being collected. EUDIPLO supports official standards and credential formats such as OpenID4VCI, OpenID4VP,
SD-JWT VC and ISO mdoc. Every change is checked against the OpenID Foundation's conformance tests.

EUDIPLO is multi-tenant. This means that hosting companies, identity providers and public IT service centres can
operate a single installation for multiple clients. Each tenant has its own keys, certificates, trust lists,
configurations, API clients and retention periods.

EUDIPLO has therefore emerged from a genuine need of one of Germany's most important digital projects, fully covering
the EUDI specification and developed specifically for this purpose.

## Support & Care for EUDIPLO by Open Elements

As an official service provider, Open Elements is now offering technical support as part of
['Support & Care for EUDIPLO'](/eudiplo) for the implementation and integration of EUDIPLO into business applications,
with guaranteed response times in German and English via our helpdesk.

This also includes tasks such as configuration, credential design, backend integration and testing with the wallets. We
also ensure the ongoing development of EUDIPLO. This means that customer-specific features and fixes are fed back into
the open-source project, so that our customers do not have to maintain their own forks. And as part of our 'Support &
Care for EUDIPLO' service, we provide vulnerability monitoring, updates, SBOM (Software Bill of Materials) and
documentation, all in compliance with the Cyber Resilience Act (CRA) or other security requirements.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/support-care-cycle.svg" width="70%" showCaption="false" alt="The Support & Care cycle: your company, Support & Care and the supported open-source projects">}}

We are also planning, in collaboration with the federal government, the federal states and public IT departments, to
provide audited and hardened container images via [container.gov.de](https://container.gov.de/), a container platform
for public administration operated by [ZenDiS](https://www.zendis.de/en) (Zentrum für Digitale Souveränität). We are
currently evaluating a hosted service in collaboration with a partner. Your interest in this may help to speed up our
decision-making process.

## EUDIPLO in practice: three demos

To illustrate this, we have created [three fictitious demos](https://eudi.solutions/) that are compatible with the EUDI
wallet:

1. **Demo Government – 'Federal Test Identity Service' (government agency):** You download a digital test identity into
   your wallet (issuance of a credential).
2. **Neon Nights (Berlin club):** You can only get tickets if you can prove via the wallet that you're over 18 (age
   verification).
3. **The Pearls (luxury hotel):** You book a room and verify your identity via the wallet; the hotel can also issue its
   own credential to the wallet (verification and issuance).

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-wallet-demos.png" width="100%" showCaption="false" alt="EUDI Wallet Demos: Demo Government, Neon Nights and The Pearls">}}

{{< button href="https://eudi.solutions/" label="Try it now" >}}

## Why we back the open project

Open Elements recognised the potential of an open, server-side solution for the EUDI wallet at an early stage, but
shelved its own efforts when the EUDIPLO project joined the LFDT. Our Managing Director, Hendrik Ebbers, is Vice-Chair
of the Technical Advisory Committee of LF Decentralized Trust and is therefore actively involved in shaping the
project's technical direction. Open Elements is now the second-largest contributor to the project.

As with our second core ['Support & Care' business](/support-care) focusing on critical Java open-source technologies
such as JUnit, Apache Maven, Apache Log4j, Apache Commons and Eclipse Temurin, we prefer to strengthen the open-source
project through professional maintenance rather than relying on our own (proprietary) isolated solution.

We actively contribute to the project and ensure that it runs reliably in your organisation.

**Would you like to find out more about our work in the fields of open source and digital trust?
[Get in touch](/contact) or [subscribe to our German newsletter](/de/newsletter).**
