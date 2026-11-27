# Wiederkehrende Rechnungen (Abo- & Dauerrechnungen)

Für regelmäßige Leistungen wie Wartungsverträge, Retainer, Mitgliedschaften oder Mieten erstellen Sie in EÜRwerk **wiederkehrende Rechnungen** (Vorlagen unter `/invoices/templates`), die automatisch nach Ihrem Zeitplan erzeugt werden.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 4 UStG</a> (Pflichtangaben &amp; Leistungszeitraum) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13.html" target="_blank" rel="noopener">§ 13 Abs. 1 Nr. 1 UStG</a> (Entstehung der Steuer bei Teilleistungen)
</div>

## Einrichtung einer wiederkehrenden Rechnung

1. **Kunde & Positionen festlegen**: Definieren Sie Empfänger, Leistungsbeschreibung, Beträge und Steuersatz einmalig.
2. **Intervall konfigurieren**: Wählen Sie den Abrechnungsrhythmus (wöchentlich, monatlich, quartalsweise, halbjährlich oder jährlich) sowie Startdatum und optionales Enddatum.
3. **Dynamische Platzhalter**: Nutzen Sie Platzhalter für den jeweiligen Leistungszeitraum (z. B. Monat/Jahr), damit jede erzeugte Rechnung die Pflichtangabe nach [§ 14 Abs. 4 Nr. 6 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) eindeutig erfüllt.
4. **Entwurf oder automatisches Festschreiben**: Entscheiden Sie, ob jede fällige Rechnung zunächst als **Entwurf** zur Prüfung angelegt oder direkt festgeschrieben und versendet wird.

## Steuerliche Besonderheit bei Dauerleistungen

Bei Dauerleistungen (z. B. monatliche Software-Betreuung) gilt die Leistung erst mit Ablauf des jeweiligen Abrechnungszeitraums als ausgeführt ([§ 13 Abs. 1 Nr. 1a UStG](https://www.gesetze-im-internet.de/ustg_1980/__13.html)). Durch die genaue Angabe des Leistungszeitraums auf jeder Einzelrechnung stellt EÜRwerk die korrekte Periodenzuordnung in Ihrer [UStVA](/steuern/ustva-elster) sicher.
