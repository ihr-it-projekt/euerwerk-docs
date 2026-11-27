# Erste Schritte & Einrichtung

Nach der Registrierung und Bestätigung Ihrer E-Mail-Adresse richten Sie in wenigen Minuten Ihren Mandanten in **EÜRwerk** ein.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__19.html" target="_blank" rel="noopener">§ 19 UStG</a> (Kleinunternehmerregelung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__138.html" target="_blank" rel="noopener">§ 138 AO</a> (Anzeige der Erwerbstätigkeit)
</div>

## 1. Unternehmensstammdaten hinterlegen

Öffnen Sie **Einstellungen → Unternehmen** (`/settings/company`) und tragen Sie Ihre Pflichtangaben ein:

- **Firmenname / Vor- und Nachname** sowie Rechtsform
- **Vollständige Anschrift** (erscheint als Absender auf allen Rechnungen gemäß [§ 14 Abs. 4 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html))
- **Steuernummer** und/oder **Umsatzsteuer-Identifikationsnummer (USt-IdNr.)** gemäß [§ 27a UStG](https://www.gesetze-im-internet.de/ustg_1980/__27a.html)
- **Bankverbindung (IBAN / BIC)** für den Zahlungshinweis auf Rechnungen und SEPA-QR-Codes

## 2. Besteuerungsart & Kontenrahmen wählen

Unter **Einstellungen → Buchhaltung** (`/settings/accounting`) legen Sie die steuerlichen Grundeinstellungen fest:

### Kleinunternehmerregelung vs. Regelbesteuerung
- **Kleinunternehmer ([§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html))**: Aktivieren Sie diese Option, wenn Ihr Gesamtumsatz im Vorjahr 25.000 € nicht überschritten hat und im laufenden Kalenderjahr 100.000 € nicht überschreitet (Werte ab 2025 gemäß Jahressteuergesetz 2024). EÜRwerk weist dann keine Umsatzsteuer aus und fügt automatisch den gesetzlichen Hinweis auf Rechnungen ein.
- **Regelbesteuerung**: Wählen Sie zwischen **Ist-Versteuerung** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html) – Umsatzsteuer entsteht erst bei Zahlungseingang) und **Soll-Versteuerung** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html) – Umsatzsteuer entsteht bei Leistungserbringung/Rechnungsstellung).

### Kontenrahmen (SKR03 / SKR04)
Wählen Sie den Standardkontenrahmen, der zu Ihrem Steuerberater passt:
- **SKR03**: Prozessgliederungsprinzip (weit verbreitet bei EÜR und Freiberuflern).
- **SKR04**: Abschlussgliederungsprinzip (strukturiert nach Bilanz/GuV gemäß [§ 266 HGB](https://www.gesetze-im-internet.de/hgb/__266.html)).

## 3. Nummernkreise & Briefpapier einrichten

Unter **Einstellungen → Dokumente** (`/settings/documents`) und **Einstellungen → Briefpapier** (`/settings/letterhead`) definieren Sie:
- Fortlaufende Nummernkreise für Rechnungen, Angebote, Aufträge, Gutschriften und Kunden (z. B. `RE-{YYYY}-{0001}`).
- Ihr PDF-Briefpapier als Hintergrund für Druck und E-Rechnungs-PDFs.

::: warning Wichtig für die Erstkonfiguration
Ändern Sie die Besteuerungsart oder den Kontenrahmen nicht mitten im laufenden Geschäftsjahr nach bereits festgeschriebenen Buchungen, sondern zum Jahreswechsel oder nach Rücksprache mit Ihrem Steuerberater.
:::
