# Mandanten, Team & Rollenkonzept

EÜRwerk ist von Grund auf **mandantenfähig** aufgebaut und trennt Berechtigungen nach dem Prinzip der minimalen Rechtevergabe (*Least Privilege*).

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://dsgvo-gesetz.de/art-32-dsgvo/" target="_blank" rel="noopener">Art. 32 DSGVO</a> (Zugriffskontrolle &amp; Sicherheit der Verarbeitung) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Nachvollziehbarkeit von Buchungsberechtigungen)
</div>

## Verfügbare Rollen (`/settings/users`)

| Rolle | Typische Personen | Berechtigungen |
| :--- | :--- | :--- |
| **`OWNER`** | Inhaber / Geschäftsführer | Vollzugriff inkl. Mandanten-Einstellungen, Teamverwaltung, Abonnement und Kontolöschung |
| **`ADMIN`** | Kaufmännische Leitung | Vollzugriff auf alle Fachmodule und Benutzerverwaltung (ohne Mandantenlöschung) |
| **`BOOKKEEPER`** | Buchhaltung / Backoffice | Rechnungen, Belege, Banking, Kontakte, Artikel, Berichte und Steuervorbereitung |
| **`ACCOUNTANT`** | Externer Steuerberater | Leserechte auf alle Buchhaltungsdaten sowie DATEV-, EÜR-, UStVA- und Beleg-Exporte |
| **`READ_ONLY`** | Prüfer / Controlling | Reiner Lesezugriff ohne Schreib- oder Festschreibungsrechte |

## Teammitglieder einladen

1. Öffnen Sie **Einstellungen → Benutzer** (`/settings/users`).
2. Tragen Sie die E-Mail-Adresse der Person ein und wählen Sie die passende Rolle.
3. EÜRwerk versendet einen zeitlich begrenzten, kryptografisch signierten Einladungslink (`/invitations/accept`).
4. Nach Annahme werden sämtliche Aktionen des Benutzers individuell im [Audit-Log](/einstellungen/sicherheit-audit) protokolliert.
