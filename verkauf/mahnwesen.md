# Mahnwesen & Verzugszinsen

Bleibt eine Ausgangsrechnung nach Ablauf des Zahlungsziels unbezahlt, unterstützt Sie das **Mahnwesen** in EÜRwerk (`/invoices/reminders`) bei der rechtssicheren Durchsetzung Ihrer Forderung.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/bgb/__286.html" target="_blank" rel="noopener">§ 286 BGB</a> (Verzug des Schuldners) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__288.html" target="_blank" rel="noopener">§ 288 BGB</a> (Verzugszinsen &amp; 40-€-Verzugspauschale) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__247.html" target="_blank" rel="noopener">§ 247 BGB</a> (Basiszinssatz der Deutschen Bundesbank)
</div>

## Wann tritt Zahlungsverzug ein? ([§ 286 BGB](https://www.gesetze-im-internet.de/bgb/__286.html))

- **Mit kalendermäßigem Zahlungsziel**: Ist auf der Rechnung ein konkretes Datum vereinbart (z. B. *„zahlbar bis 15.05.“*), tritt Verzug nach [§ 286 Abs. 2 Nr. 1 BGB](https://www.gesetze-im-internet.de/bgb/__286.html) automatisch am Folgetag ein – auch ohne vorherige Mahnung.
- **30-Tage-Regel**: Spätestens **30 Tage nach Fälligkeit und Zugang** der Rechnung tritt Verzug ein ([§ 286 Abs. 3 BGB](https://www.gesetze-im-internet.de/bgb/__286.html)). Bei Verbrauchern (B2C) gilt dies jedoch nur, wenn auf diese Rechtsfolge in der Rechnung ausdrücklich hingewiesen wurde!

## Gesetzliche Verzugszinsen & Pauschale ([§ 288 BGB](https://www.gesetze-im-internet.de/bgb/__288.html))

| Kundengruppe | Gesetzlicher Verzugszinssatz | Verzugspauschale |
| :--- | :--- | :--- |
| **Verbraucher (B2C)** | **5 Prozentpunkte** über dem Basiszinssatz ([§ 288 Abs. 1 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | Keine gesetzliche Pauschale (nur tatsächlich entstandene Mahnkosten ab Verzug) |
| **Unternehmer (B2B)** | **9 Prozentpunkte** über dem Basiszinssatz ([§ 288 Abs. 2 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | **40,00 € Pauschale** ([§ 288 Abs. 5 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) |

::: info Umsatzsteuer auf Mahngebühren & Verzugszinsen
Echte Verzugszinsen, Mahngebühren und die 40-€-Pauschale sind steuerrechtlich **Schadensersatz** und daher **nicht umsatzsteuerbar** (keine USt auf Mahngebühren berechnen).
:::

## Mahnstufen in EÜRwerk

1. **Zahlungserinnerung (Stufe 0/1)**: Freundlicher Hinweis ohne Gebühren nach Ablauf des Zahlungsziels.
2. **1. und 2. Mahnung**: Konfigurierbare Mahnfrist, automatische Berechnung der tagesgenauen Verzugszinsen sowie optionaler Mahngebühren / B2B-Pauschale.
3. **Letzte Mahnung / Übergabe**: Eindeutige Fristsetzung vor Einleitung eines gerichtlichen Mahnverfahrens oder Inkasso.
4. **Versand & Protokollierung**: Alle erzeugten Mahnungen werden als PDF archiviert und direkt an der Rechnung protokolliert.
