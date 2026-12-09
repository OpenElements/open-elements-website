---
outdated: false
showInBlog: true
title: "Open Elements startet Support & Care für EUDIPLO"
date: 2026-12-08
author: hendrik
excerpt: "Open Elements bietet als einer der ersten europäischen Service-Provider professionellen Support für EUDIPLO an – die Open-Source-Middleware, die die European Digital Identity Wallet (EUDI) auf Serverseite implementiert."
categories: [Open Elements, Open-Source, Digital Trust, EUDIPLO]
preview_image: "/posts/preview-images/wallet-green.svg"
---

Open Elements ist eines der ersten europäischen Unternehmen, die sich nun zum offenen EUDIPLO-Projekt bekennen und dafür
professionelle Services bereitstellen. Bei dem Projekt handelt es sich um eine Open-Source-Middleware, die die mit der
eIDAS-2.0-Verordnung (EU 2024/1183) einhergehende European Digital Identity Wallet (EUDI) auf Serverseite implementiert.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/open-elements-eudiplo.svg" width="70%" showCaption="false" alt="Open Elements + EUDIPLO">}}

Wir bieten im Rahmen des [„Support & Care für EUDIPLO“-Programms](/eudiplo) technischen Support zur Einführung und
Integration von EUDIPLO in Anwendungen von Unternehmen, die EUDI künftig implementieren wollen oder müssen. Wie bei
unserem anderen „Support & Care“-Kerngeschäft zu kritischen Java-Open-Source-Technologien stärken wir bei EUDIPLO Open
Source, offene Standards und digitale Souveränität – ohne Vendor-Lock-in, dafür aber nach dem Prinzip: Wer mit Open
Source Geld verdient, gibt nachweisbar etwas an das entsprechende Projekt zurück.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-wallet-flow.svg" width="80%" showCaption="true" alt="Eine Person teilt Nachweise aus ihrer Wallet über eine Middleware mit einer Unternehmensanwendung">}}

## Warum EUDI?

Im Zuge der [eIDAS-2.0-Verordnung](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32024R1183) müssen
Unternehmen aus bestimmten Branchen ab Ende 2027 eine Anbindung für European Digital Identity Wallets bereitstellen. Mit
ihr können EU-Bürger und -Bürgerinnen ihren Ausweis und andere digitale Nachweise wie Führerschein, Zeugnisse,
Arbeitsnachweis und Bankdaten speichern und gezielt vorlegen. Die EU-Verordnung zielt auf vier zentrale Punkte:

- Im Sinne der Datensouveränität sollen Bürger und Bürgerinnen entscheiden können, welche Daten sie weitergeben.
- EUDI-Lösungen gewährleisten eine Ende-zu-Ende-Verschlüsselung nach EU-Standards.
- Sie sollen effiziente und schnelle Identifizierungen ohne großen bürokratischen Aufwand ermöglichen.
- Es werden einheitliche Lösungen in allen EU-Mitgliedstaaten bereitgestellt.

Von der Verordnung betroffene Branchen sind Banken, Mobilfunkanbieter, Verkehrsunternehmen, Energieversorger,
Krankenhäuser, Hochschulen und sehr große Online-Plattformen. In Deutschland steht ab Januar 2027 die vom
Bundesministerium für Digitales und Staatsmodernisierung (BMDS) verantwortete Wallet unter dem Namen
[„d-you“](https://d-you.gov.de/) zur Verfügung.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-europe.svg" width="80%" showCaption="true" alt="Menschen in ganz Europa nutzen ihre EUDI-Wallet auf dem Smartphone">}}

## Was ist EUDIPLO?

Die EUDI-Wallet-Verpflichtung steht also kurz bevor – und damit neue Herausforderungen für alle Unternehmen, die zur
Umsetzung der genannten Verordnung verpflichtet sind. Gebraucht wird hierfür eine Software, mit der sich künftig
Nachweise sicher aus der Wallet abfragen oder selbst Nachweise ausstellen lassen.

Doch glücklicherweise gibt es mit [EUDIPLO](https://eudiplo.dev/) bereits eine hierfür entwickelte Open-Source-Lösung
(Apache 2.0 License). Es handelt sich um eine offene und herstellerneutrale Middleware zwischen
Unternehmensanwendungen und den EUDI-Wallets der Nutzer, die im Zuge der Entwicklungen von d-you entstanden ist.
Mittlerweile hat sie ihre neutrale Heimat als
[Projekt von LF Decentralized Trust (LFDT)](https://openwallet.foundation/projects/eudiplo/) unter dem Dach der Linux
Foundation, einer der wichtigsten internationalen Open-Source-Stiftungen.

Bei EUDIPLO geht es um zwei zentrale Aufgaben:

- **Verifikation:** Die Anwendung stellt eine API-Anfrage, zum Beispiel „Ist die Person über 18?“. EUDIPLO kümmert sich
  um den kompletten Austausch mit der Wallet, prüft Signaturen, Vertrauenslisten und Widerrufe und liefert ein sauberes
  Ergebnis zurück.
- **Nachweise ausstellen (Issuance):** Mit einem Aufruf kann eine Organisation selbst Nachweise in die Wallet
  ausstellen, etwa einen Mitarbeiterausweis oder ein Zertifikat.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudiplo-architecture-de.svg" width="100%" showCaption="true" alt="EUDIPLO-Architektur: von der EUDI-Wallet bis zu eurer Unternehmensanwendung">}}

Die Informationen der Kommunikation mit und aus der Wallet werden im Sinne des Datenschutzes verschlüsselt und nur auf
eigenen Servern entschlüsselt. Daten werden ohne die Erhebung etwaiger Analytics nach einer einstellbaren Frist
gelöscht. EUDIPLO unterstützt offizielle Standards und Credential-Formate wie OpenID4VCI, OpenID4VP, SD-JWT VC und ISO
mdoc. Jede Änderung wird gegen Konformitätstests der OpenID Foundation geprüft.

EUDIPLO ist mandantenfähig. Das heißt, dass Hosting-Unternehmen, Identitätsanbieter und öffentliche
IT-Dienstleistungszentren eine einzige Installation für viele Kunden betreiben können. Jeder Mandant verfügt über
eigene Schlüssel, Zertifikate, Vertrauenslisten, Konfigurationen, API-Clients und Aufbewahrungsfristen.

EUDIPLO ist also aus einem echten Bedarf eines der wichtigsten Digitalprojekte Deutschlands entstanden, das die
EUDI-Spezifikation vollständig abdeckt und genau dafür entwickelt wurde.

## Support & Care für EUDIPLO von Open Elements

Als offizieller Service-Provider bietet Open Elements ab sofort im Rahmen von
[„Support & Care für EUDIPLO“](/eudiplo) technischen Support zur Einführung und Integration von EUDIPLO in
Unternehmensanwendungen mit garantierten Antwortzeiten auf Deutsch und Englisch über unseren Helpdesk.

Inkludiert sind auch Aufgaben wie Konfiguration, Credential Design, Anbindung ans Backend und Tests mit den Wallets.
Wir sichern außerdem die Weiterentwicklung von EUDIPLO zu. Das bedeutet, dass kundenspezifische Features und Fixes
zurück ins Open-Source-Projekt fließen, sodass unsere Kunden keine eigenen Forks pflegen müssen. Und wir gewährleisten
im Zuge von „Support & Care für EUDIPLO“ Schwachstellen-Monitoring, Updates, SBOM (Software Bill of Materials) und
Dokumentation, alles konform mit dem Cyber Resilience Act (CRA) oder anderen Security-Anforderungen.

{{< centered-image src="/posts/2026-12-08-eudiplo-support/support-care-cycle.svg" width="70%" showCaption="false" alt="Der Support-&-Care-Kreislauf: Unternehmen, Support & Care und die unterstützten Open-Source-Projekte">}}

Geplant sind außerdem gemeinsam mit Bund, Ländern und öffentlicher IT geprüfte und gehärtete Container-Images über
[container.gov.de](https://container.gov.de/), einer vom [ZenDiS](https://www.zendis.de/) (Zentrum für Digitale
Souveränität) betriebenen Container-Plattform für die öffentliche Verwaltung. Ein gehostetes Angebot evaluieren wir
gerade gemeinsam mit einem Partner. Euer Interesse daran mag unsere Entscheidung dahingehend beschleunigen.

## EUDIPLO in der Praxis: drei Demos

Zur Veranschaulichung haben wir [drei fiktive Demos](https://eudi.solutions/) gebaut, die mit der EUDI-Wallet
kompatibel sind:

1. **Demo Government – „Federal Test Identity Service“ (Behörde):** Man lädt sich eine digitale Test-Identität in die
   Wallet (Ausstellung eines Nachweises).
2. **Neon Nights (Berliner Club):** Tickets gibt es nur, wenn man per Wallet nachweist, dass man über 18 ist
   (Altersverifikation).
3. **The Pearls (Luxushotel):** Man bucht ein Zimmer und weist sich dabei per Wallet aus; das Hotel kann zusätzlich
   selbst einen Nachweis in die Wallet ausstellen (Verifikation und Ausstellung).

{{< centered-image src="/posts/2026-12-08-eudiplo-support/eudi-wallet-demos.png" width="100%" showCaption="false" alt="EUDI Wallet Demos: Demo Government, Neon Nights und The Pearls">}}

{{< button href="https://eudi.solutions/" label="Jetzt ausprobieren" >}}

## Warum wir auf das offene Projekt setzen

Open Elements hat frühzeitig das Potenzial einer offenen Lösung der EUDI-Wallet auf Serverseite erkannt, die eigenen
Bemühungen aber ad acta gelegt, als das EUDIPLO-Projekt zur LFDT kam. Unser Geschäftsführer Hendrik Ebbers ist Vice
Chair des Technical Advisory Committee von LF Decentralized Trust und dadurch an der technischen Ausrichtung des
Projekts aktiv beteiligt. Open Elements ist mittlerweile zweitstärkster Committer im Projekt.

Wie bei unserem zweiten [„Support & Care“-Kerngeschäft](/support-care) zu kritischen Java-Open-Source-Technologien wie
JUnit, Apache Maven, Apache Log4j, Apache Commons und Eclipse Temurin stärken wir im Zuge professioneller Wartung von
Open Source lieber das offene Projekt, als auf eine eigene (proprietäre) Insellösung zu setzen.

Wir arbeiten aktiv am Projekt mit und sorgen dafür, dass es bei euch im Betrieb zuverlässig läuft.

**Du möchtest mehr über unsere Arbeit in den Bereichen Open Source und Digital Trust erfahren?
[Kontaktiere uns](/contact) oder [abonniere unseren Newsletter](/newsletter).**
