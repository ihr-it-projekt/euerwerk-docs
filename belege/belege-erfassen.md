# Belege erfassen, OCR & Duplikatprüfung

Unter **Belege** (`/vouchers`) erfassen Sie sämtliche Eingangsrechnungen, Quittungen und sonstige Einnahmen- oder Ausgabenbelege.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Belegzwang &amp; Ordnungsvorschriften) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__15.html" target="_blank" rel="noopener">§ 15 UStG</a> (Vorsteuerabzug) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 4 EStG</a> (Betriebsausgaben)
</div>

## Voraussetzungen für den Vorsteuerabzug ([§ 15 Abs. 1 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__15.html))

Um die in einer Eingangsrechnung ausgewiesene Umsatzsteuer als **Vorsteuer** geltend zu machen, müssen folgende Bedingungen erfüllt sein:
1. Die Leistung wurde von einem anderen Unternehmer für Ihr Unternehmen ausgeführt.
2. Ihnen liegt eine ordnungsgemäße Rechnung mit allen Pflichtangaben nach [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) (bzw. bis 250 € brutto nach [§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html)) vor.
3. Sie sind **nicht** als Kleinunternehmer nach [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) von der Umsatzsteuer befreit.

## Automatische Erkennung (E-Rechnung & OCR)

Beim Hochladen eines Belegs (PDF, PNG, JPG oder XML) wählt EÜRwerk automatisch das beste Ausleseverfahren:
- **ZUGFeRD / XRechnung**: Strukturierte XML-Daten werden direkt und verlustfrei übernommen.
- **PDF & Bilddateien**: Die integrierte Texterkennung (OCR) liest Rechnungsdatum, Lieferant, Rechnungsnummer, Netto-/Bruttobetrag und Steuersatz aus und füllt das Formular vor.
- **Massen-Upload**: Mehrere Belege können gleichzeitig hochgeladen und nacheinander im geteilten Beleg-Viewer geprüft werden.

## Automatische Duplikaterkennung (SHA-256)

Für jede hochgeladene Datei berechnet EÜRwerk eine kryptografische **SHA-256-Prüfsumme**. Wird derselbe Beleg versehentlich ein zweites Mal hochgeladen, warnt EÜRwerk sofort und verhindert doppelte Betriebsausgaben oder doppelten Vorsteuerabzug.

## Beleg festschreiben

Nach Prüfung von Betrag, Buchungskategorie (SKR03/SKR04), Steuersatz (inkl. Reverse Charge nach [§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html)) und Kostenstelle wird der Beleg festgeschrieben und unveränderlich im Objektspeicher archiviert.

::: tip Produktübersicht
Erfahren Sie mehr auf der Produktseite [GoBD-konforme Belegerfassung mit OCR & Kassenbuch](https://app.euerwerk.net/funktionen/belegerfassung-gobd).
:::
