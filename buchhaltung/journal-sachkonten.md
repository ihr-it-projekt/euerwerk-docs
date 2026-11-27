# Doppelte Buchführung, Buchungsjournal & Sachkonten

Neben der klassischen Einnahmenüberschussrechnung führt EÜRwerk im Hintergrund ein vollständiges **doppeltes Buchungssystem** nach **Soll und Haben** auf Basis von **SKR03** oder **SKR04**.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__238.html" target="_blank" rel="noopener">§ 238 HGB</a> (Buchführungspflicht &amp; Grundsätze ordnungsmäßiger Buchführung) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a> (Führung der Handelsbücher) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__140.html" target="_blank" rel="noopener">§ 140 AO</a> (Derivative Buchführungspflicht)
</div>

## 1. Buchungsjournal (`/accounting/journal`)

Das **Journal (Grundbuch)** listet sämtliche Buchungssätze chronologisch auf:
- **Automatische Buchungssätze**: Jede festgeschriebene Rechnung, jeder Beleg, jede Zahlung und jede Abschreibung erzeugt automatisch einen ausgeglichenen Soll-an-Haben-Buchungssatz.
- **Manuelle Buchungen**: Für Umbuchungen, Privatanteile, Abgrenzungen oder Korrekturen können berechtigte Rollen manuelle Buchungssätze erfassen. EÜRwerk erzwingt dabei strikt **Summe Soll = Summe Haben** (doppelte Buchführung).
- **GoBD-Sperre**: Festgeschriebene Buchungen sind unveränderlich und können nur per Stornobuchung (Generalumkehr) korrigiert werden.

## 2. Sachkonten / Hauptbuch (`/accounting/ledger`)

Im **Hauptbuch** betrachten Sie alle Bewegungen gegliedert nach einzelnen Sachkonten (z. B. `1200 Bank`, `8400 Erlöse 19 % USt`, `4210 Miete` im SKR03 bzw. die entsprechenden Konten im SKR04):
- Filter nach Geschäftsjahr, Zeitraum und Kostenstelle
- Laufender Kontosaldo (Anfangsbestand, Soll-/Haben-Verkehrszahlen, Endbestand)
- Direkter Absprung vom Buchungssatz zum verknüpften Originalbeleg (PDF / E-Rechnung)
