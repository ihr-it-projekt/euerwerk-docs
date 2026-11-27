# Zahlungsabgleich, Teilzahlungen, Skonto & Umbuchungen

Durch den **Zahlungsabgleich** verknüpfen Sie importierte Bank- oder PayPal-Transaktionen direkt mit Ihren offenen Ausgangsrechnungen und Eingangsbelegen.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Zufluss- und Abflussprinzip) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 Abs. 1 UStG</a> (Steuerberichtigung bei Skonto / Zahlungsabzug)
</div>

## Automatische Zuordnungsvorschläge

EÜRwerk analysiert jede neue Banktransaktion anhand von:
- **Rechnungs- oder Belegnummer** im Verwendungszweck
- **Betrag** (exakte Übereinstimmung oder übliche Skontosätze wie 2 % / 3 %)
- **Name / IBAN** des Kunden oder Lieferanten

Passende Treffer werden Ihnen direkt zum Bestätigen vorgeschlagen. Nach Bestätigung wechselt der Dokumentstatus automatisch auf **Bezahlt** (`PAID`) mit dem exakten Wertstellungsdatum der Bank.

## Sonderfälle sauber verbuchen

| Fall | Behandlung in EÜRwerk | Steuerliche Wirkung |
| :--- | :--- | :--- |
| **Teilzahlung** | Transaktion als Teilzahlung zuordnen; der offene Restbetrag bleibt unter *Offene Posten* sichtbar | Bei EÜR / Ist-Versteuerung wird nur der tatsächlich zugeflossene Teilbetrag steuerwirksam |
| **Skonto / Zahlungsabzug** | Differenz beim Abgleich als **Skonto** markieren | Mindert das Entgelt und berichtigt automatisch Umsatzsteuer bzw. Vorsteuer nach [§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html) |
| **Sammelzahlung** | Eine Banktransaktion auf mehrere Rechnungen oder Belege gleichzeitig aufteilen | Jedes zugeordnete Dokument wird einzeln als bezahlt markiert |
| **Geldtransit / Umbuchung** | Übertrag zwischen zwei eigenen Konten (z. B. Girokonto ↔ PayPal oder Bank ↔ Kasse) als **Umbuchung** markieren | Erfolgsneutral – keine doppelte Einnahme oder Ausgabe! |
| **Privatentnahme / Privateinlage** | Private Kontobewegungen auf einem gemischt genutzten Konto entsprechend kennzeichnen | Keine Auswirkung auf Gewinn (EÜR) oder Umsatzsteuer |
