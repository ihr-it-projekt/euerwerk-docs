# GoBD & Festschreibung (Enshrine)

Die **Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff (GoBD)** bilden das rechtliche Fundament jeder digitalen Buchhaltung in Deutschland. EÜRwerk setzt diese Anforderungen technisch konsequent um.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__145.html" target="_blank" rel="noopener">§ 145 AO</a> (Allgemeine Anforderungen) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Ordnungsvorschriften) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 AO</a> (Aufbewahrung &amp; Datenzugriff) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a>
</div>

## Die sechs Grundprinzipien der GoBD

1. **Nachvollziehbarkeit und Nachprüfbarkeit**: Keine Buchung ohne Beleg; jeder Geschäftsvorfall ist vom Ursprungsbeleg bis zur EÜR/UStVA lückenlos verfolgbar.
2. **Vollständigkeit**: Sämtliche steuerrelevanten Geschäftsvorfälle werden lückenlos erfasst.
3. **Richtigkeit**: Beträge, Steuersätze und Kontierungen entsprechen den tatsächlichen Verhältnissen.
4. **Zeitgerechte Buchungen**: Bareinnahmen und -ausgaben sind täglich festzuhalten ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)), unbare Geschäftsvorfälle zeitnah (in der Regel innerhalb von 10 Tagen bzw. bis zum Ablauf des Folgemonats bei periodenweiser Erfassung).
5. **Ordnung**: Systematische Ablage nach Sachkonten, Kostenstellen und Zeitfolge.
6. **Unveränderbarkeit**: Einmal festgeschriebene Einträge dürfen nicht mehr spurlos verändert oder gelöscht werden ([§ 146 Abs. 4 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)).

## Das Festschreibungsprinzip (*Enshrine*) in EÜRwerk

In EÜRwerk durchlaufen Rechnungen und Belege einen klar getrennten Lebenszyklus:

| Status | Bearbeitbar? | Löschen möglich? | GoBD-Bedeutung |
| :--- | :---: | :---: | :--- |
| **Entwurf (`DRAFT`)** | Ja | Ja | Vorbereitungsphase, noch kein steuerrelevanter Versand |
| **Festgeschrieben (`ENSHRINED` / `OPEN` / `PAID`)** | **Nein** | **Nein** | Unveränderlich gesperrt, Hash-gesichert, revisionssicher archiviert |
| **Storniert (`CANCELLED`)** | **Nein** | **Nein** | Korrektur ausschließlich über eine gegenläufige Stornorechnung / Stornobuchung |

::: danger Keine nachträgliche Löschung festgeschriebener Belege
Sobald eine Rechnung oder ein Beleg festgeschrieben wurde, sperrt EÜRwerk alle steuerrelevanten Felder (Beträge, Datum, Empfänger, Steuersatz, Positionen) sowohl in der Oberfläche als auch auf Datenbankebene. Fehler werden GoBD-konform ausschließlich über eine **Stornorechnung** korrigiert.
:::

## Kryptografisches Audit-Log

Jede sicherheits- und buchungsrelevante Aktion (Erstellen, Festschreiben, Zahlung buchen, Stornieren, Export) wird in einem **kryptografisch verketteten Audit-Log** (HMAC-SHA-256-Hashkette) protokolliert. Manipulationen an früheren Einträgen würden die Prüfkette sofort brechen.

## Gesetzliche Aufbewahrungsfristen ([§ 147 Abs. 3 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html))

- **10 Jahre**: Bücher, Aufzeichnungen, Inventare, Jahresabschlüsse, EÜR, Buchungsbelege, Verfahrensdokumentation.
- **8 Jahre**: Eingangs- und Ausgangsrechnungen (seit 01.01.2025 durch das Bürokratieentlastungsgesetz IV von 10 auf 8 Jahre verkürzt – [§ 147 Abs. 3 Satz 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html) & [§ 14b Abs. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html)).
- **6 Jahre**: Empfangene und abgesandte Handels- oder Geschäftsbriefe (z. B. Angebote, Auftragsbestätigungen).

Die Frist beginnt jeweils mit dem Schluss des Kalenderjahres, in dem das Dokument entstanden ist.

::: tip Produktübersicht
Entdecken Sie alle Funktionen von EÜRwerk im Überblick unter [EÜRwerk Funktionen](https://app.euerwerk.net/funktionen) und [Buchhaltung für Kleinunternehmer (§ 19 UStG)](https://app.euerwerk.net/funktionen/kleinunternehmer).
:::
