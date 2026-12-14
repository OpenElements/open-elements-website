---
outdated: false
showInBlog: true
title: "Die diplomatische Schicht zwischen Ihrem Backend und der EUDI Wallet"
date: 2026-12-08
author: azeez
excerpt: "Bis Ende 2027 müssen Banken, Telekommunikationsanbieter und große Online-Plattformen die EUDI Wallet akzeptieren. EUDIPLO ist Open-Source-Middleware, die OpenID4VCI, OpenID4VP und die Credential-Formate für Sie übernimmt: Ihr Backend spricht über eine einfache JSON-API mit den Wallets, und Schlüssel und Daten bleiben bei Ihnen."
categories: [Open Elements, Open-Source, Digital Trust, Wallets, Credentials]
preview_image: "/posts/preview-images/eudi-wallet-blue.svg"
---

# Die diplomatische Schicht zwischen Ihrem Backend und der EUDI Wallet

Seit Jahren funktioniert der Identitätsnachweis im Netz nach demselben Muster. Eine Bank verlangt ein Foto Ihres Personalausweises. Ein Shop lässt Sie ein Kästchen ankreuzen, dass Sie über 18 sind. Eine Mietplattform schickt Sie in einen Videocall. Jeder Dienst sammelt mehr, als er braucht, prüft weniger, als er sollte, und speichert den Rest irgendwo, wo er ihn lieber nicht hätte.

Die European Digital Identity (EUDI) Wallet ersetzt das durch etwas Besseres. Ihre Identität liegt als verifizierbarer Nachweis auf Ihrem Smartphone, ausgestellt von Ihrem Mitgliedstaat. Stellt ein Dienst eine Frage wie „Ist diese Person über 18?“, beantwortet die Wallet genau diese Frage, kryptografisch signiert, und nichts darüber hinaus.

Diese Zukunft hat ein Datum. eIDAS 2.0 verpflichtet jeden Mitgliedstaat, bis Ende 2026 mindestens eine EUDI Wallet anzubieten. Bis Ende 2027 müssen Banken, Telekommunikation, Verkehr, Energie, Gesundheit, Bildung und sehr große Online-Plattformen sie akzeptieren, wenn Nutzerinnen und Nutzer sie verwenden möchten.

Um diese Frist einzuhalten, reicht ein QR-Code auf der Login-Seite nicht aus. Es bedeutet, OpenID4VCI und OpenID4VP, SD-JWT VC und mdoc, Trust Lists, Status Lists, Device Binding und verschlüsselte Antworten zu implementieren. Und danach, mit den Spezifikationen Schritt zu halten, während sie sich weiterentwickeln.

Von außen wirkt eine Altersprüfung mit der Wallet einfach: Code scannen, bestätigen, fertig. Hinter dieser Interaktion stecken jedoch [14 Protokollschritte](https://eudiplo.dev/#how). Die Ausstellung eines Nachweises braucht 18.

Dieser Artikel stellt [EUDIPLO](https://eudiplo.dev) vor, die Open-Source-Middleware, die diese Schritte für Sie ausführt: was sie ist, wie sie funktioniert, welche Designentscheidungen dahinterstehen und wie Sie loslegen.

## Das Problem, das EUDIPLO löst

Jede Organisation, die sich dem EUDI-Wallet-Ökosystem anschließt, steht vor derselben Wahl:

1. **Selbst bauen:** Volle Kontrolle, aber Sie setzen Protokollbibliotheken zusammen, die es für Ihren Stack vielleicht gar nicht gibt, testen sie gegen Konformitäts-Suites und schreiben sie bei jeder Änderung einer Spezifikation neu.
2. **Eine geschlossene Identitätsplattform mieten:** Schneller Start, aber die Cloud des Anbieters entschlüsselt jede Antwort Ihrer Nutzer, verwaltet meist Ihre Schlüssel und rechnet pro Transaktion ab. Ein späterer Wechsel wird teuer.
3. **Middleware betreiben, die Sie kontrollieren:** Jemand anderes pflegt die Protokolle. Sie behalten die Schlüssel, die Daten und die Infrastruktur.

EUDIPLO ist die dritte Option. Es sitzt zwischen Ihrem Backend und den Wallets Ihrer Nutzer, spricht jedes Protokoll auf Wallet-Seite und bietet Ihrer Anwendung eine einfache JSON-API.

## So funktioniert es: ein API-Aufruf

So sieht eine Altersprüfung aus Sicht Ihres Backends aus.

Holen Sie sich zuerst mit den Zugangsdaten Ihres API-Clients ein Token. Fordern Sie dann von der Wallet einen Altersnachweis an:

```bash
curl -s -X POST https://eudiplo.example.com/api/verifier/offer \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "response_type": "uri", "requestId": "age-over-18" }'
```

EUDIPLO gibt zwei Wallet-Links und eine Session-ID zurück:

```json
{
  "uri": "openid4vp://?client_id=x509_hash%3A…&request_uri=https%3A%2F%2Feudiplo.example.com%2Fpresentations%2F…%2Foid4vp%2Frequest&request_uri_method=get",
  "crossDeviceUri": "openid4vp://?client_id=x509_hash%3A…&request_uri=https%3A%2F%2Feudiplo.example.com%2Fpresentations%2F…%2Foid4vp%2Frequest%2Fno-redirect&request_uri_method=get",
  "session": "0b6f3a8e-6d0c-4b8e…"
}
```

Zeigen Sie `crossDeviceUri` als QR-Code an, oder öffnen Sie `uri` direkt, wenn die Wallet auf demselben Smartphone läuft. Beide Links sagen der Wallet nur, wo sie die signierte Anfrage abholen kann. Die Session-ID bleibt in Ihrem Backend, die Wallet sieht sie nie.

Die Person scannt den Code, bestätigt, und Ihr Backend erhält ein sauberes Ergebnis:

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

Das ist die gesamte Integration. Kein Name. Kein Geburtsdatum. Nur die Antwort auf die Frage, die Sie gestellt haben.

![Ihr Backend ruft EUDIPLO über eine JSON-API auf; EUDIPLO spricht über OpenID4VP oder OpenID4VCI mit der Wallet der Nutzer, erhält eine verschlüsselte Antwort und liefert das Ergebnis per Webhook, SSE oder Polling zurück](/posts/2026-12-08-the-diplomatic-layer-between-your-backend-and-the-eudi-wallet/eudiplo-flow.de.svg)

Die Ausstellung funktioniert genauso. Ein Aufruf von `POST /api/issuer/offer` mit den Claims aus Ihrem eigenen System, etwa einer HR-Datenbank oder einer Mitgliederliste, und EUDIPLO liefert den Nachweis an die Wallet.

### Was unter der Wasseroberfläche passiert

Dieser eine Aufruf für eine Altersprüfung löst [14 Protokollschritte](https://eudiplo.dev/#how) aus, die Ihr Code nie sieht. Sie gliedern sich in vier Phasen:

1. **Anfrage erstellen und signieren:** Eine DCQL-Query aus Ihrer Konfiguration, signiert mit Ihrem Access-Zertifikat und einer frischen Nonce, dazu Ihr Registrierungszertifikat, damit die Wallet anzeigen kann, wer fragt und warum.
2. **Antwort empfangen:** Ausschließlich verschlüsselte Antworten, wobei die für die Wallet sichtbare ID von Ihrer Session getrennt bleibt.
3. **Nachweis prüfen:** Die Signatur des Ausstellers, jeder offengelegte Claim gegen seinen Digest, Device Binding, der Aussteller gegen Ihre Trust List und der Widerrufsstatus.
4. **Ergebnis liefern:** Ein Session-Eintrag für das Audit, dann ein JSON-Ergebnis an Ihr Backend.

Bei der Ausstellung kommen Wallet-Attestierung, DPoP-gebundene Tokens, Key-Attestierung, ein Status-List-Eintrag für einen späteren Widerruf, Selective Disclosure und das Signieren in Ihrem HSM oder KMS hinzu.

Sie müssen diese Schritte weder bauen noch testen noch neu schreiben, wenn sich die Spezifikationen ändern.

## Designentscheidung 1: Self-Hosted statt SaaS

Das ist die Entscheidung, die alles andere an EUDIPLO prägt.

> **Das Prinzip:** Was Nutzer aus ihren Wallets teilen, soll Ihre Systeme erreichen und sonst niemanden.

EUDIPLO ist Software, die Sie betreiben, kein Dienst, den Sie mieten. Das hat drei konkrete Folgen:

1. **Personenbezogene Daten bleiben bei Ihnen:** Die Wallet verschlüsselt ihre Antwort mit einem Schlüssel, den Ihre Instanz nur für diese eine Anfrage erzeugt. Entschlüsselt wird auf Ihrem Server, danach wird gelöscht oder anonymisiert, nach einer Aufbewahrungsfrist, die Sie festlegen: standardmäßig 24 Stunden.
2. **Signaturschlüssel liegen in Ihrem HSM:** Schlüssel können als nicht exportierbar in einem HSM über PKCS#11, in AWS KMS oder in HashiCorp Vault erzeugt werden. Jede Signatur entsteht dort.
3. **Nichts telefoniert nach Hause:** Keine Analytics, keine Lizenzprüfungen, keine Update-Checks. Traces und Metriken gehen nur an einen OpenTelemetry-Collector, den Sie betreiben, oder nirgendwohin.

**Der Preis dafür:** Sie betreiben es selbst. EUDIPLO läuft als ein Backend-Container, optional mit PostgreSQL, S3-kompatiblem Speicher und einem externen Schlüsselspeicher. Das ist Infrastruktur, die Ihr Team besitzt, patcht und überwacht.

## Designentscheidung 2: Mandantenfähig von Anfang an

> **Das Prinzip:** Eine Installation soll viele Organisationen bedienen können, mit denselben Datenschutzgarantien für jede.

Hosting-Unternehmen, Identitätsanbieter und öffentliche IT-Dienstleister können eine EUDIPLO-Installation für viele Kunden betreiben. Jeder Mandant hat eigene Schlüssel, Zertifikate, Trust Lists, Konfigurationen, API-Clients und eine eigene Aufbewahrungsfrist. Drei Mandanten auf einer Installation könnten zum Beispiel so aussehen:

| Mandant | Signaturschlüssel | Aufbewahrung (`ttlSeconds` / `cleanupMode`) |
| --- | --- | --- |
| shop.example | Eigene Schlüssel | Gelöscht nach 1 Stunde (`3600` / `full`) |
| bank.example | Im HSM der Bank | Gelöscht nach 24 Stunden (`86400` / `full`) |
| city.example | Eigene Schlüssel | Anonymisiert nach 7 Tagen (`604800` / `anonymize`) |

Das ist keine Theorie. [espuni](https://age.dev/Register) betreibt auf diese Weise Altersverifikation als Dienst für Online-Plattformen.

## Designentscheidung 3: Jeder Stack, jedes Bereitstellungsmodell

> **Das Prinzip:** Ihr Backend soll weder Sprache noch Framework noch Architektur wechseln müssen, um mit einer Wallet zu sprechen.

EUDIPLO wird über HTTP integriert. Jede Instanz liefert eine OpenAPI-3.1-Beschreibung, sodass Sie es aus jeder Sprache aufrufen oder einen Client generieren können. Wenn Sie mit TypeScript arbeiten, reduziert das SDK eine Ausstellung auf wenige Zeilen:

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

Ergebnisse erreichen Ihr Backend so, wie es am besten passt: per Webhook, Server-Sent Events oder Polling. Mit Server-Sent Events abonniert Ihr Backend die Session und erhält jede Statusänderung in dem Moment, in dem sie passiert:

```bash
curl -N https://eudiplo.example.com/api/session/$SESSION/events \
  -H "Authorization: Bearer $TOKEN"
```

```text
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"active","updatedAt":"2026-12-08T10:15:02Z"}
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"fetched","updatedAt":"2026-12-08T10:15:09Z"}
data: {"id":"0b6f3a8e-6d0c-4b8e…","status":"completed","updatedAt":"2026-12-08T10:15:14Z"}
```

Der Stream endet, sobald die Session abgeschlossen, fehlgeschlagen oder abgelaufen ist. Danach liefert `GET /api/session/$SESSION` das oben gezeigte Ergebnis. Wenn Sie lieber pollen, rufen Sie denselben Endpunkt alle ein bis zwei Sekunden auf, bis sich der Status ändert.

Und es ist nicht nur eine API. Ein [Web-Client](https://eudiplo.dev) läuft neben EUDIPLO auf Ihren Servern, sodass Ihr Team Nachweise und Verifikationsanfragen konfigurieren, mit einer echten Wallet testen und jede Session verfolgen kann, ohne Code zu schreiben. Alles, was der Web-Client kann, steht auch über die API und eine [CLI](https://docs.eudiplo.dev/operate/cli) zur Verfügung.

## Designentscheidung 4: Standards zuerst, kontinuierlich getestet

> **Das Prinzip:** Eine Wallet-Integration ist nur so gut wie ihre Interoperabilität.

Jede Änderung an EUDIPLO läuft gegen die Konformitäts-Suite der OpenID Foundation für OpenID4VCI und OpenID4VP. Unterstützt werden:

- **Protokolle:** OpenID4VCI 1.0, OpenID4VP 1.0, DCQL, PAR, PKCE, DPoP und die Digital Credentials API
- **Credential-Formate:** SD-JWT VC und ISO 18013-5 mdoc
- **Vertrauen und Widerruf:** Trust Lists nach ETSI TS 119 602 und Token Status List

Und es wird mit echten Wallets getestet: der [EU Reference Wallet](https://github.com/eu-digital-identity-wallet), [Paradym](https://paradym.id), [Multipaz](https://developer.multipaz.org) und der [EU Age Verification App](https://ageverification.dev).

## Was Teams damit bauen

| Anwendungsfall | Wer | Was EUDIPLO tut |
| --- | --- | --- |
| Altersverifikation | Online-Plattformen, Shops | Fragt „über 18“ ab und sonst nichts |
| Kunden-Onboarding | Banken, Versicherungen, Telekommunikationsanbieter | Füllt Registrierungs- und KYC-Formulare aus der Personal ID des Mitgliedstaats aus |
| Eigene Nachweise | Arbeitgeber, Hochschulen, Vereine | Stellt Mitarbeiterausweise, Studierendenausweise, Mitgliedschaften oder Tickets aus |
| Interoperabilitätstests | Wallet-Hersteller, nationale Programme | Stellt einen konformen Issuer und Verifier mit echten Zertifikaten bereit |

## Wer es heute einsetzt

EUDIPLO ist kein Prototyp. Es betreibt den [EUDI Wallet Playground](https://playground.eudi-wallet.org), in dem das deutsche EUDI-Ökosystem Wallets und ihre Interoperabilität testet, sowie den mandantenfähigen Altersverifikationsdienst von espuni.

Auch unsere eigene [EUDI-Wallet-Demo-Suite](https://eudi.solutions) haben wir darauf gebaut. Drei Demos, eine Wallet:

1. [**Demo Government**](https://gov.eudi.solutions/) stellt eine Testidentität aus.
2. [**Neon Nights**](https://neon-nights.eudi.solutions/) prüft, ob ein Gast über 18 ist, und erfährt sonst nichts.
3. [**The Pearls**](https://pearls.eudi.solutions/) empfängt die Identität eines Gastes und stellt die Buchung zurück in die Wallet aus.

## Warum jetzt

![Meilensteine von eIDAS 2.0: Mai 2024 Inkrafttreten; Dezember 2024 erste Durchführungsrechtsakte; Ende 2026 bietet jeder Mitgliedstaat eine EUDI Wallet an; Ende 2027 müssen regulierte Branchen und sehr große Plattformen sie akzeptieren](/posts/2026-12-08-the-diplomatic-layer-between-your-backend-and-the-eudi-wallet/eidas-milestones.de.svg)

Die Termine stehen fest. Dienste, die auf Identität angewiesen sind, müssen bereit sein, die Wallet zu akzeptieren, und die dafür nötigen Protokolle sind schon jetzt komplex und entwickeln sich weiter.

## Erste Schritte

> Die Demo läuft mit Docker Compose. Stellen Sie also sicher, dass Docker installiert ist und läuft.

Unter Linux oder macOS installieren Sie die CLI und starten eine Demo-Umgebung:

```bash
curl -fsSL https://eudiplo.dev/install.sh | bash
eudiplo demo
```

Unter Windows, oder wenn Sie bereits Node.js 22.12 oder neuer haben, führen Sie stattdessen `npx @eudiplo/cli demo` aus.

Die Demo startet die API unter `http://localhost:3000` und den Web-Client unter `http://localhost:4200`, mit Beispieldaten zum Ausprobieren.

Wenn Sie bereit sind, selbst zu bauen, führt Sie das [Cookbook](https://docs.eudiplo.dev) durch die Installation von EUDIPLO, die Ausstellung eines Nachweises an die Wallet auf Ihrem Smartphone und dessen Prüfung.

## Ist EUDIPLO das Richtige für Sie?

1. **Sie müssen Nachweise aus der EUDI Wallet akzeptieren oder ausstellen:** Genau das macht es, und nur das.
2. **Sie wollen die Daten Ihrer Nutzer und Ihre Schlüssel behalten:** Self-Hosting ist der Standard, kein Upgrade.
3. **Sie bedienen viele Organisationen:** Mandantenfähigkeit ist eingebaut.
4. **Ihr Backend ist nicht in TypeScript geschrieben:** Einfaches HTTP und OpenAPI funktionieren mit jedem Stack.
5. **Sie wollen gar keine Infrastruktur betreiben:** Dann brauchen Sie jemanden, der es für Sie betreibt, oder einen anderen Ansatz.

## Wie es weitergeht

EUDIPLO ist Open Source unter der Apache-2.0-Lizenz, wird von [LF Decentralized Trust](https://www.lfdecentralizedtrust.org) gehostet und offen entwickelt. Es gibt keine Lizenzgebühren, keine Preise pro Transaktion und keinen Lock-in.

Es ist nicht der einzige Weg, die EUDI Wallet zu integrieren. Aber es ist ein Weg, bei dem Ihre Daten auf Ihren Servern bleiben, Ihre Schlüssel in Ihrem HSM und die Protokollarbeit außerhalb Ihrer Roadmap.

Probieren Sie die Demos auf [eudi.solutions](https://eudi.solutions) aus, lesen Sie die Dokumentation auf [docs.eudiplo.dev](https://docs.eudiplo.dev) oder treten Sie der Community auf [Discord](https://discord.gg/5Q4bgBQABa) bei. Und wenn Sie eine Produktionsintegration planen, bietet [Support & Care für EUDIPLO](/eudiplo) Support, Integration und Weiterentwicklung durch aktive Contributor des Projekts.
