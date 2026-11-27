# Anlagevermögen, AfA & GWG

Wirtschaftsgüter, die Ihrem Unternehmen länger als ein Jahr dienen (z. B. Laptops, Büromöbel, Maschinen, Fahrzeuge), werden nicht immer sofort im Jahr der Anschaffung vollständig als Ausgabe abgezogen, sondern über ihre betriebsgewöhnliche Nutzungsdauer abgeschrieben (**Absetzung für Abnutzung – AfA**).

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__7.html" target="_blank" rel="noopener">§ 7 EStG</a> (Absetzung für Abnutzung) ·
  <a href="https://www.gesetze-im-internet.de/estg/__6.html" target="_blank" rel="noopener">§ 6 Abs. 2 &amp; 2a EStG</a> (GWG &amp; Sammelposten) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 Satz 5 EStG</a> (Anlageverzeichnis)
</div>

## Wertgrenzen im Überblick (Netto-Anschaffungskosten)

| Kategorie | Wertgrenze (netto) | Behandlung in EÜRwerk | Rechtsgrundlage |
| :--- | :--- | :--- | :--- |
| **Sofortaufwand** | bis 250,00 € | Sofortige Betriebsausgabe ohne Aufnahme ins Anlageverzeichnis | [§ 6 Abs. 2 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Geringwertige Wirtschaftsgüter (GWG)** | 250,01 € bis **800,00 €** | Sofortabschreibung im Jahr der Anschaffung (Aufzeichnung im GWG-Verzeichnis) | [§ 6 Abs. 2 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Sammelposten (Pool-AfA, Wahlrecht)** | 250,01 € bis **1.000,00 €** | Einheitliche Abschreibung über **5 Jahre** zu je 20 % pro Jahr | [§ 6 Abs. 2a EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Reguläres Anlagegut (lineare AfA)** | über 800,00 € (bzw. 1.000,00 €) | Monatliche lineare Abschreibung über die amtliche AfA-Nutzungsdauer (*pro rata temporis*) | [§ 7 Abs. 1 EStG](https://www.gesetze-im-internet.de/estg/__7.html) |

::: tip Digital-AfA (Computer & Software)
Für bestimmte digitale Wirtschaftsgüter (Computerhardware und Betriebs-/Anwendersoftware) lässt die Finanzverwaltung per BMF-Schreiben eine verkürzte Nutzungsdauer von **1 Jahr** zu.
:::

## Verwaltung in EÜRwerk (`/vouchers/assets`)

- **Anlagegut anlegen**: Direkt aus einem erfassten Ausgabenbeleg oder manuell unter **Belege → Anlagevermögen**.
- **Automatischer Abschreibungsplan**: EÜRwerk berechnet die jährlichen AfA-Raten zeitanteilig ab dem Anschaffungsmonat gemäß [§ 7 Abs. 1 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__7.html).
- **Anlage AVEÜR**: Alle erfassten Wirtschaftsgüter fließen automatisch in das amtliche **Anlageverzeichnis zur EÜR** (`/tax/aveuer`) ein.
- **GWG-Monitor & AfA-Vorschau**: Im Controlling-Bereich (`/reports/analytics/gwg-monitor` und `/reports/analytics/depreciation-forecast`) behalten Sie Schwellenwerte und künftige Abschreibungen im Blick.
