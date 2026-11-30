# E-Rechnung (ZUGFeRD 2.2 & XRechnung)

EÜRwerk unterstützt sowohl die **Erstellung** als auch den **Empfang und die Prüfung** strukturierter elektronischer Rechnungen nach der europäischen Norm **EN 16931**.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 1 UStG</a> (Definition der elektronischen Rechnung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27.html" target="_blank" rel="noopener">§ 27 Abs. 38 UStG</a> (Übergangsregelungen 2025–2028) ·
  <a href="https://www.gesetze-im-internet.de/erechv/" target="_blank" rel="noopener">E-Rechnungsverordnung (ERechV)</a> (öffentliche Auftraggeber)
</div>

## Was gilt seit 2025 für B2B-Rechnungen in Deutschland?

Durch das Wachstumschancengesetz ist die **E-Rechnung** im inländischen Geschäftsverkehr zwischen Unternehmen (**B2B**) verbindlich eingeführt worden:

- **Seit 01.01.2025 (Empfangspflicht)**: Jedes inländische Unternehmen – einschließlich Kleinunternehmern – muss in der Lage sein, strukturierte E-Rechnungen (ZUGFeRD / XRechnung) zu empfangen und GoBD-konform im Originalformat zu archivieren.
- **Übergangsfristen für den Versand ([§ 27 Abs. 38 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html))**:
  - Bis **31.12.2026**: Papier- und PDF-Rechnungen (sonstige Rechnungen) sind im B2B-Bereich noch allgemein zulässig (bei PDF mit Zustimmung des Empfängers).
  - Bis **31.12.2027**: Unternehmen mit einem Vorjahresumsatz bis **800.000 €** dürfen weiterhin sonstige Rechnungen ausstellen.
  - Ab **01.01.2028**: Vollständige E-Rechnungspflicht für steuerpflichtige B2B-Umsätze im Inland.
- **Ausnahmen**: Kleinbetragsrechnungen bis 250 € ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html)), Fahrausweise ([§ 34 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__34.html)) sowie steuerfreie Leistungen nach § 4 Nr. 8–29 UStG. Auch Kleinunternehmer nach [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) sind von der **Ausstellungs**pflicht befreit (nicht jedoch von der Empfangspflicht).

## Unterstützte Formate in EÜRwerk

| Format | Aufbau | Typischer Einsatz |
| :--- | :--- | :--- |
| **ZUGFeRD 2.2 (EN 16931 / Comfort)** | Hybrides PDF/A-3 mit eingebetteter strukturierter XML-Datei (`factur-x.xml`) | B2B-Standard – sowohl menschenlesbar (PDF) als auch maschinenlesbar (XML) |
| **XRechnung (CII & UBL)** | Reine XML-Datei gemäß Standard der KoSIT | Öffentliche Auftraggeber (Bund, Länder, Kommunen) inkl. **Leitweg-ID** |

## E-Rechnungen empfangen & visualisieren

Laden Sie eingehende ZUGFeRD-PDFs oder XRechnung-XML-Dateien einfach im Bereich **Belege** (`/vouchers/new`) hoch:
- EÜRwerk erkennt das strukturierte XML automatisch, extrahiert alle Kopf-, Positions- und Steuerdaten fehlerfrei ohne OCR-Verlust und rendert eine menschenlesbare Ansicht im integrierten **E-Rechnungs-Viewer**.
- Die Original-XML-Datei wird unverändert im Objektspeicher aufbewahrt ([§ 147 Abs. 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)).

::: tip Produktübersicht
Alle Vorteile und Formate im Überblick: [Rechnungsprogramm & E-Rechnung (ZUGFeRD / XRechnung)](https://app.euerwerk.net/funktionen/e-rechnung).
:::
