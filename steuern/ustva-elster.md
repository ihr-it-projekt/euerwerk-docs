# Umsatzsteuer-Voranmeldung (UStVA) & ELSTER (ERiC)

Regelbesteuerte Unternehmer melden ihre vereinnahmte Umsatzsteuer und die abziehbare Vorsteuer periodisch über die **Umsatzsteuer-Voranmeldung (UStVA)** an das Finanzamt. EÜRwerk berechnet alle Kennzahlen automatisch und unterstützt die offizielle elektronische Übermittlung über **ELSTER (ERiC)**.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18.html" target="_blank" rel="noopener">§ 18 UStG</a> (Besteuerungsverfahren &amp; Voranmeldezeitraum) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__46.html" target="_blank" rel="noopener">§ 46 UStDV</a> (Dauerfristverlängerung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13b.html" target="_blank" rel="noopener">§ 13b UStG</a> (Reverse Charge)
</div>

## Voranmeldezeiträume & Abgabefristen ([§ 18 Abs. 1 & 2 UStG](https://www.gesetze-im-internet.de/ustg_1980/__18.html))

Der Voranmeldezeitraum richtet sich nach der Zahllast des vorangegangenen Kalenderjahres (aktualisierte Schwellenwerte ab 2025 gemäß Bürokratieentlastungsgesetz IV):

| Zahllast im Vorjahr | Voranmeldezeitraum | Reguläre Frist | Mit Dauerfristverlängerung ([§ 46 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__46.html)) |
| :--- | :--- | :--- | :--- |
| über **9.000 €** | Monatlich | 10. des Folgemonats | + 1 Monat (mit Sondervorauszahlung 1/11) |
| **2.000 € bis 9.000 €** | Vierteljährlich (Quartal) | 10. nach Quartalsende | + 1 Monat (ohne Sondervorauszahlung) |
| bis **2.000 €** | Jährlich (Befreiung von UStVA möglich) | Mit Jahreserklärung | — |

::: info Ist- vs. Soll-Versteuerung
- Bei **Ist-Versteuerung** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html)) berücksichtigt EÜRwerk Ihre Ausgangsrechnungen erst im Zeitraum des **Zahlungseingangs**.
- Bei **Soll-Versteuerung** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html)) zählt das **Leistungs- bzw. Rechnungsdatum**, unabhängig vom Zahlungseingang.
:::

## Übermittlung via ELSTER / ERiC (`/tax/ustva`)

1. **Vorschau & Plausibilitätsprüfung**: EÜRwerk aggregiert alle steuerrelevanten Buchungen in die amtlichen UStVA-Kennzahlen (u. a. KZ 81 für 19 %, KZ 86 für 7 %, KZ 66 für Vorsteuer, KZ 46/47 für Reverse Charge).
2. **Testübermittlung**: Vor dem produktiven Versand können Sie eine Validierung über den offiziellen **ERiC-Worker** (ELSTER Rich Client der Finanzverwaltung) durchführen.
3. **Echtübermittlung & Übertragungsprotokoll**: Nach erfolgreicher Übermittlung wird das amtliche Übertragungsprotokoll inklusive Transferticket GoBD-konform archiviert.

::: tip Produktübersicht
Mehr zur direkten ERiC-Anbindung und dem DATEV-Export finden Sie unter [ELSTER UStVA, EÜR & DATEV-Export](https://app.euerwerk.net/funktionen/elster-datev).
:::
