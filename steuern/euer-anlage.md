# Einnahmenüberschussrechnung (Anlage EÜR & AVEÜR)

Die **Einnahmenüberschussrechnung (EÜR)** ermittelt den steuerlichen Gewinn als Überschuss der Betriebseinnahmen über die Betriebsausgaben. EÜRwerk bereitet alle Werte direkt nach der Struktur der amtlichen **Anlage EÜR** (`/tax/euer`) und **Anlage AVEÜR** (`/tax/aveuer`) auf.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 EStG</a> (Gewinnermittlung durch EÜR) ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Zufluss- und Abflussprinzip) ·
  <a href="https://www.gesetze-im-internet.de/estdv_1955/__60.html" target="_blank" rel="noopener">§ 60 Abs. 4 EStDV</a> (Elektronische Übermittlungspflicht)
</div>

## Das Zufluss- und Abflussprinzip ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

- **Betriebseinnahmen** werden in dem Kalenderjahr erfasst, in dem sie Ihnen tatsächlich **zugeflossen** sind (Zahlungseingang auf dem Bankkonto oder in der Kasse).
- **Betriebsausgaben** werden in dem Kalenderjahr abgezogen, in dem sie tatsächlich **abgeflossen** sind (Zahlungsabgang).
- **Ausnahme – 10-Tage-Regel ([§ 11 Abs. 1 Satz 2 & Abs. 2 Satz 2 EStG](https://www.gesetze-im-internet.de/estg/__11.html))**: Regelmäßig wiederkehrende Zahlungen (z. B. Miete, Umsatzsteuer-Vorauszahlungen, Versicherungen), die kurze Zeit (bis zu 10 Tage) vor oder nach dem Jahreswechsel fällig und gezahlt werden, sind dem Jahr der wirtschaftlichen Zugehörigkeit zuzurechnen.
- **Ausnahme – Anlagevermögen**: Anschaffungskosten abnutzbarer Anlagegüter oberhalb der GWG-Grenze werden über die [AfA](/belege/anlagevermoegen-afa) verteilt.

## Elektronische Übermittlungspflicht ([§ 60 Abs. 4 EStDV](https://www.gesetze-im-internet.de/estdv_1955/__60.html))

Die Anlage EÜR muss grundsätzlich **elektronisch nach amtlich vorgeschriebenem Datensatz** über ELSTER an das Finanzamt übermittelt werden.

## Aufbau in EÜRwerk

1. **Zeitraum wählen**: Wählen Sie unter **Steuern → Anlage EÜR** das gewünschte Veranlagungsjahr.
2. **Zeilenprüfung**: Jede amtliche EÜR-Kennzahl lässt sich per Klick bis auf die zugrunde liegenden Einzelbuchungen (Rechnungen, Belege, Abschreibungen) aufschlüsseln.
3. **Anlage AVEÜR**: Das zugehörige Anlageverzeichnis wird unter `/tax/aveuer` automatisch aus dem [Anlagevermögen](/belege/anlagevermoegen-afa) erzeugt.
4. **Export / Übermittlung**: Export als strukturierter Bericht für Ihren Steuerberater oder direkte Vorbereitung für ELSTER.

::: tip Produktübersicht
Mehr zur automatischen EÜR-Erstellung finden Sie auf der Produktseite [EÜR Software online (EÜRwerk)](https://app.euerwerk.net/funktionen/euer-software).
:::
