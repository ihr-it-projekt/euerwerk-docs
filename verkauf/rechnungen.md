# Rechnungen & gesetzliche Pflichtangaben

Über den Bereich **Rechnungen** (`/invoices`) erstellen, prüfen, versenden und archivieren Sie Ihre Ausgangsrechnungen GoBD-konform.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 UStG</a> (Ausstellung von Rechnungen) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14a.html" target="_blank" rel="noopener">§ 14a UStG</a> (Besondere Fälle / Reverse Charge / igL) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__33.html" target="_blank" rel="noopener">§ 33 UStDV</a> (Kleinbetragsrechnungen) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 UStG</a> (Änderung der Bemessungsgrundlage)
</div>

## Pflichtangaben einer regulären Rechnung ([§ 14 Abs. 4 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html))

EÜRwerk prüft und befüllt automatisch alle gesetzlich vorgeschriebenen Rechnungsbestandteile:

1. **Vollständiger Name und Anschrift** des leistenden Unternehmers und des Leistungsempfängers
2. **Steuernummer** oder **USt-IdNr.** des leistenden Unternehmers
3. **Ausstellungsdatum** (Rechnungsdatum)
4. **Fortlaufende, einmalige Rechnungsnummer** (über Ihren Nummernkreis vergeben)
5. **Menge und Art** der gelieferten Gegenstände bzw. Umfang und Art der sonstigen Leistung
6. **Zeitpunkt der Lieferung oder Leistung** (Leistungsdatum / Leistungszeitraum)
7. **Entgelt nach Steuersätzen aufgeschlüsselt** (Netto, Steuersatz, Steuerbetrag, Brutto) sowie vereinbarte Rabatte/Skonti
8. **Hinweis auf Steuerbefreiung** (z. B. Kleinunternehmer nach [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html), innergemeinschaftliche Lieferung oder Reverse Charge nach [§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html))

## Kleinbetragsrechnungen bis 250 € brutto ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html))

Bei Rechnungen, deren Gesamtbetrag **250 € (inkl. Umsatzsteuer)** nicht übersteigt, genügen vereinfachte Angaben: Name und Anschrift des Leistenden, Ausstellungsdatum, Menge und Art der Leistung sowie das Bruttoentgelt samt anzuwendendem Steuersatz (oder Hinweis auf Steuerbefreiung).

## Arbeitsablauf in EÜRwerk

1. **Entwurf anlegen** (`/invoices/new`): Kunde wählen, Positionen, Steuersätze (19 %, 7 %, 0 % steuerfrei / Reverse Charge), Zahlungsziel und ggf. Skonto erfassen.
2. **Vorschau prüfen**: Die Live-Vorschau zeigt das fertige Drucklayout inklusive Briefpapier und EPC-QR-Code (GiroCode).
3. **Festschreiben (*Enshrine*)**: Mit dem Festschreiben wird die endgültige Rechnungsnummer vergeben, das PDF bzw. die E-Rechnung unveränderlich im Objektspeicher (S3) abgelegt und das Dokument gegen Bearbeitung gesperrt.
4. **Versenden**: Direkt per E-Mail (optional mit eingebetteter ZUGFeRD-XML oder XRechnung) oder als PDF-Download.
5. **Zahlung erfassen**: Manuell oder automatisch über den Banking-Zahlungsabgleich.

## Rechnung korrigieren (Stornorechnung)

Muss eine bereits festgeschriebene Rechnung korrigiert werden (z. B. falscher Betrag oder falsche Anschrift), erstellen Sie in EÜRwerk direkt aus der Rechnung eine **Stornorechnung**. Diese hebt die ursprüngliche Rechnung buchhalterisch vollständig auf ([§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html)) und bewahrt die lückenlose GoBD-Nachvollziehbarkeit. Anschließend erstellen Sie eine neue, korrigierte Rechnung.
