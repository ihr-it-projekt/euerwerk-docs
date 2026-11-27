# Briefpapier, Drucklayout, Textvorlagen & Nummernkreise

Gestalten Sie alle Ausgangsdokumente einheitlich im Erscheinungsbild Ihres Unternehmens und erfüllen Sie gleichzeitig die formellen Anforderungen des Umsatzsteuer- und Handelsrechts.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 4 Nr. 4 UStG</a> (Fortlaufende, einmalige Rechnungsnummer) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__37a.html" target="_blank" rel="noopener">§ 37a HGB</a> /
  <a href="https://www.gesetze-im-internet.de/gmbhg/__35a.html" target="_blank" rel="noopener">§ 35a GmbHG</a> (Pflichtangaben auf Geschäftsbriefen)
</div>

## 1. Nummernkreise (`/settings/documents`)

Nach [§ 14 Abs. 4 Nr. 4 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) muss jede Rechnung eine **fortlaufende Nummer mit einer oder mehreren Zahlenreihen** tragen, die zur Identifizierung der Rechnung **einmalig** vergeben wird.

In EÜRwerk konfigurieren Sie separate Nummernkreise für:
- Rechnungen, Stornorechnungen und Gutschriften
- Angebote, Auftragsbestätigungen und Lieferscheine
- Kunden (Debitoren) und Lieferanten (Kreditoren)

Sie können Präfixe und Jahres-Platzhalter verwenden (z. B. `RE-2026-0001`). Die Nummernvergabe erfolgt erst beim **Festschreiben** transaktionssicher in der Datenbank, sodass auch bei paralleler Arbeit keine doppelten Nummern entstehen.

## 2. Briefpapier & Drucklayout (`/settings/letterhead`)

- **Eigenes PDF-Briefpapier**: Laden Sie eine DIN-A4-PDF-Vorlage hoch (separat für die erste Seite und Folgeseiten). EÜRwerk legt den Rechnungsinhalt präzise darüber – kompatibel mit **DIN 5008** (Fensterbriefumschlag).
- **Pflichtangaben in der Fußzeile**: Hinterlegen Sie für Kapitalgesellschaften (GmbH, UG) oder eingetragene Kaufleute (e. K.) die gesetzlichen Geschäftsbriefangaben (Rechtsform, Sitz, Registergericht, Handelsregisternummer, Geschäftsführer) gemäß [§ 37a HGB](https://www.gesetze-im-internet.de/hgb/__37a.html) bzw. [§ 35a GmbHG](https://www.gesetze-im-internet.de/gmbhg/__35a.html).

## 3. Textvorlagen (`/settings/text-templates`)

Unter **Einstellungen → Textvorlagen** pflegen Sie wiederverwendbare Kopf- und Fußtexte sowie E-Mail-Vorlagen für Angebote, Rechnungen, Mahnungen und Zahlungserinnerungen (z. B. Zahlungsziele, Skontohinweise, Reverse-Charge-Hinweise oder Kleinunternehmer-Vermerke).
