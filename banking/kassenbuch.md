# Kassenbuch & Bargeldführung

Wenn Ihr Unternehmen Bargeld vereinnahmt oder Barausgaben aus einer Geschäftskasse tätigt, führen Sie in EÜRwerk ein **GoBD-konformes Kassenbuch** als eigenes Zahlungskonto unter `/banking`.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 Satz 2 AO</a> (Tägliche Aufzeichnung von Kasseneinnahmen und -ausgaben) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146a.html" target="_blank" rel="noopener">§ 146a AO</a> (Elektronische Aufzeichnungssysteme / TSE) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146b.html" target="_blank" rel="noopener">§ 146b AO</a> (Kassen-Nachschau)
</div>

## Strenge Regeln der Finanzverwaltung für Bargeld

Bei Betriebsprüfungen und unangekündigten **Kassen-Nachschauen** ([§ 146b AO](https://www.gesetze-im-internet.de/ao_1977/__146b.html)) prüft das Finanzamt Bargeldkassen besonders genau. EÜRwerk unterstützt Sie bei der Einhaltung der Kernpflichten:

1. **Kassensturzfähigkeit**: Der rechnerische Kassenbestand in EÜRwerk muss jederzeit mit dem tatsächlich in der Kasse liegenden Bargeld übereinstimmen.
2. **Kein negativer Kassenbestand**: Eine Bargeldkasse kann physisch niemals unter `0,00 €` fallen. EÜRwerk warnt bzw. blockiert Buchungen, die zu einem negativen Saldo führen würden.
3. **Tägliche Erfassung ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html))**: Bareinnahmen und Barausgaben sind täglich festzuhalten – inklusive eindeutigem Beleg (Quittung, Eigenbeleg oder Z-Bon).
4. **Unveränderlichkeit**: Einmal festgeschriebene Kassenbuchungen lassen sich nicht mehr löschen oder überschreiben, sondern nur durch eine nachvollziehbare Gegenbuchung korrigieren.

::: warning Hinweis zu elektronischen Registrierkassen (TSE)
Wenn Sie ein elektronisches Kassensystem (POS-Kasse) einsetzen, unterliegt dieses der Pflicht zur **Technischen Sicherheitseinrichtung (TSE)** nach [§ 146a AO](https://www.gesetze-im-internet.de/ao_1977/__146a.html) sowie der Kassenmeldepflicht beim Finanzamt. EÜRwerk fungiert als buchhalterisches Kassenbuch, in das die Tagesabschlüsse (Z-Bons) übernommen werden, und ersetzt keine zertifizierte POS-Registrierkasse.
:::
