# Bankkonten, PSD2-Anbindung & Kontoauszug-Import

Über den Bereich **Banking** (`/banking`) verbinden Sie Ihre Geschäftskonten mit EÜRwerk, importieren Kontobewegungen und gleichen diese direkt mit offenen Rechnungen und Belegen ab.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 AO</a> (Vollständige &amp; zeitgerechte Erfassung) ·
  <a href="https://www.gesetze-im-internet.de/zag_2018/" target="_blank" rel="noopener">Zahlungsdiensteaufsichtsgesetz – ZAG (PSD2)</a> ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Zufluss- und Abflussprinzip)
</div>

## Unterstützte Wege zur Kontodaten-Erfassung

### 1. Direkte PSD2-Bankanbindung über finAPI *(aktuell noch nicht aktiv)*

::: warning Hinweis: finAPI derzeit noch nicht freigeschaltet
Die direkte PSD2-Bankanbindung über **finAPI** ist in EÜRwerk technisch vorbereitet, aber **aktuell noch nicht aktiv**. Nutzen Sie bis zur Freischaltung bitte den **CSV-Kontoauszug-Import** oder den **PayPal-Import** (siehe unten).
:::

- **Regulierte Schnittstelle**: Der Kontozugriff erfolgt nach Aktivierung über die BaFin-regulierte PSD2-Schnittstelle via **finAPI** mit starker Kundenauthentifizierung (SCA / 2FA bei Ihrer Bank).
- **Sicherheit**: EÜRwerk speichert niemals Ihre Online-Banking-PIN. Zugangs-Tokens werden verschlüsselt (AES-256-GCM) abgelegt.
- **Automatischer Abruf**: Neue Umsätze werden regelmäßig synchronisiert und auf Duplikate geprüft.

### 2. CSV-Kontoauszug-Import
Für Banken ohne aktive PSD2-Verbindung unterstützt EÜRwerk vordefinierte und benutzerdefinierte CSV-Profile, u. a. für:
- **Sparkasse** (CAMT-CSV / MT940-CSV)
- **Deutsche Bank**, **Commerzbank**, **N26** und weitere deutsche Banken
- **PayPal** (direkte API-Anbindung sowie CSV-Export)

### 3. Duplikate & unvollständige Buchungen prüfen
Unter **Banking → Duplikate** (`/banking/duplicates`) und **Banking → Unvollständig** (`/banking/incomplete`) erkennen und bereinigen Sie doppelte Importzeilen oder noch nicht zugeordnete Umsätze, bevor Sie die UStVA oder EÜR erstellen.

## Bedeutung für das Zufluss-/Abflussprinzip ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

In der Einnahmenüberschussrechnung zählt grundsätzlich das **Wertstellungs- bzw. Zahlungsdatum** auf dem Bankkonto – nicht das Rechnungsdatum. Durch den direkten Abgleich zwischen Bankumsatz und Rechnung/Beleg setzt EÜRwerk automatisch das steuerlich korrekte Zahlungsdatum.
