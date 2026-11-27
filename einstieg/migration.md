# Datenimport & Migration

Wenn Sie von einer anderen Buchhaltungssoftware oder aus Tabellenkalkulationen zu **EÜRwerk** wechseln, unterstützen Sie die integrierten Import- und Migrationsassistenten dabei, Stammdaten und historische Belege sauber zu übernehmen.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 5 AO</a> (Aufbewahrung auf Datenträgern &amp; Systemwechsel) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 Abs. 6 AO</a> (Datenzugriff nach Systemwechsel)
</div>

## Was sollte bei einem Systemwechsel beachtet werden?

Nach den GoBD (Ziffer 9 „Datenzugriff“) müssen auch nach einem Softwarewechsel alle steuerrelevanten Daten des Altsystems bis zum Ablauf der gesetzlichen Aufbewahrungsfrist (8 bzw. 10 Jahre) **maschinell auswertbar** bleiben.

- **Empfohlener Wechselzeitpunkt**: Idealerweise zum **Beginn eines neuen Geschäftsjahres (01.01.)**. Ein unterjähriger Wechsel ist möglich, erfordert jedoch die saubere Übernahme der bisherigen Salden bzw. Eröffnungsbilanzwerte.
- **Altdaten sichern**: Exportieren Sie vor Abschaltung Ihres Altsystems stets ein vollständiges **DATEV- / GDPdU-Archiv** inklusive aller Originalbelege.

## Importmöglichkeiten in EÜRwerk

| Bereich | Pfad in EÜRwerk | Unterstützte Inhalte |
| :--- | :--- | :--- |
| **Migrationsassistent** | `/settings/migration` | Geführte Übernahme von Mandantendaten, Belegen, Rechnungen und Kontakten |
| **Kontakte-Import** | `/contacts/import` | CSV-Import von Kunden (Debitoren) und Lieferanten (Kreditoren) inkl. Spaltenzuordnung |
| **Artikel-Import** | `/parts/import` | CSV-Import von Produkten, Dienstleistungen, Einheiten, Steuersätzen und Preisen |
| **Bank- & PayPal-Import** | `/banking` | CSV-Kontoauszüge (Sparkasse, Deutsche Bank, Commerzbank, N26) sowie PayPal-Exporte |

::: tip Laufende Migration im Blick behalten
Während einer umfangreichen Datenmigration zeigt EÜRwerk ein Statusbanner am oberen Bildschirmrand an, damit Sie den Fortschritt nachverfolgen können und keine doppelten Importe anstoßen.
:::
