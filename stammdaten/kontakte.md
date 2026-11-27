# Kontakte (Debitoren & Kreditoren)

Unter **Kontakte** (`/contacts`) verwalten Sie zentral alle Kunden (Debitoren), Lieferanten (Kreditoren) und Geschäftspartner Ihres Unternehmens.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27a.html" target="_blank" rel="noopener">§ 27a UStG</a> (Umsatzsteuer-Identifikationsnummer) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18e.html" target="_blank" rel="noopener">§ 18e UStG</a> (Bestätigungsverfahren für USt-IdNr.) ·
  <a href="https://dsgvo-gesetz.de/art-6-dsgvo/" target="_blank" rel="noopener">Art. 6 Abs. 1 lit. b &amp; c DSGVO</a> (Rechtsgrundlage für Kundendaten)
</div>

## Struktur eines Kontakts in EÜRwerk

- **Rolle & Kontonummer**: Eindeutige Kundennummer (Debitor, z. B. ab `10000`) bzw. Lieferantennummer (Kreditor, z. B. ab `70000`) – direkt kompatibel mit dem [DATEV-Export](/steuern/ebilanz-steuerberater).
- **Adressen & Ansprechpartner**: Mehrere Adressen (Rechnungs- und Lieferadresse) sowie Kommunikationswege (E-Mail für Rechnungsversand, Telefon, Website).
- **Steuerliche Merkmale**:
  - **USt-IdNr.** für steuerfreie innergemeinschaftliche Lieferungen und Reverse-Charge-Leistungen (prüfen Sie EU-USt-IdNrn. qualifiziert beim Bundeszentralamt für Steuern nach [§ 18e UStG](https://www.gesetze-im-internet.de/ustg_1980/__18e.html)).
  - **Leitweg-ID** für öffentliche Auftraggeber bei [XRechnung](/verkauf/e-rechnung).
  - **Standard-Zahlungsziel, Skonto & Zahlungsmethode**.
- **Benutzerdefinierte Felder & Kategorien**: Strukturieren Sie Kontakte nach Branchen, Kundengruppen oder eigenen Zusatzfeldern.

## CSV-Import (`/contacts/import`)

Vorhandene Kunden- und Lieferantenlisten importieren Sie über den geführten CSV-Importer inklusive Spaltenzuordnung und Validierung, ohne doppelte Einträge anzulegen.
