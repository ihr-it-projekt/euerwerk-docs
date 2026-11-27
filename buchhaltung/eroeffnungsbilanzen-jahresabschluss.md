# Eröffnungsbilanzen, Jahresabschluss & Periodensperre

Am Beginn und am Ende eines Geschäftsjahres sorgen **Eröffnungsbilanzwerte (EB-Werte)** und ein sauberer **Jahresabschluss** dafür, dass Bestandskonten nahtlos fortgeführt und abgeschlossene Perioden gegen versehentliche Änderungen geschützt werden.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__242.html" target="_blank" rel="noopener">§ 242 HGB</a> (Pflicht zur Aufstellung von Eröffnungsbilanz &amp; Jahresabschluss) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__252.html" target="_blank" rel="noopener">§ 252 Abs. 1 Nr. 1 HGB</a> (Bilanzidentität: Schlussbilanz = Eröffnungsbilanz des Folgejahres)
</div>

## 1. Eröffnungsbilanzwerte erfassen (`/accounting/opening-balances`)

Wenn Sie mit EÜRwerk neu starten oder aus einer anderen Software wechseln, erfassen Sie hier die Anfangsbestände Ihrer Bestandskonten (z. B. Bankkonten, Kasse, Forderungen, Verbindlichkeiten, Anlagevermögen, Eigenkapital) gegen das **Saldenvortragskonto** (`9000` in SKR03/SKR04).

## 2. Jahresabschluss & Saldovortrag (`/accounting/year-end`)

Der geführte Jahresabschluss-Assistent in EÜRwerk prüft Schritt für Schritt:
1. **Vollständigkeit**: Offene Belegentwürfe, nicht zugeordnete Bankumsätze und noch nicht gebuchte [AfA-Raten](/belege/anlagevermoegen-afa).
2. **Ergebnisermittlung**: Abschluss der Erfolgskonten (GuV / EÜR) und Berechnung des Jahresüberschusses bzw. Jahresfehlbetrags.
3. **Saldovortrag (Bilanzidentität nach [§ 252 Abs. 1 Nr. 1 HGB](https://www.gesetze-im-internet.de/hgb/__252.html))**: Die Endbestände der Bestandskonten werden automatisch als Eröffnungsbilanzwerte in das neue Geschäftsjahr vorgetragen.
4. **Periodensperre**: Das abgeschlossene Geschäftsjahr wird gesperrt, sodass rückwirkende Buchungen versehentlich weder Ihre bereits übermittelte UStVA noch Ihre EÜR/Bilanz verfälschen können.
