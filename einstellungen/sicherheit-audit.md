# Sicherheit, 2FA, Audit-Log & Datenschutz (DSGVO)

Buchhaltungsdaten gehören zu den sensibelsten Daten eines Unternehmens. EÜRwerk schützt Ihren Mandanten nach den Vorgaben der **DSGVO**, der **GoBD** und der **OWASP Top 10**.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://dsgvo-gesetz.de/art-32-dsgvo/" target="_blank" rel="noopener">Art. 32 DSGVO</a> (Sicherheit der Verarbeitung) ·
  <a href="https://dsgvo-gesetz.de/art-17-dsgvo/" target="_blank" rel="noopener">Art. 17 Abs. 3 lit. b DSGVO</a> (Recht auf Löschung vs. Aufbewahrungspflicht) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 AO</a> (Aufbewahrungsfristen)
</div>

## Technische & organisatorische Sicherheitsmaßnahmen

### Strikte Mandantentrennung (Row-Level Security)
Alle Mandantendaten in der PostgreSQL-Datenbank sind auf Datenbankebene durch **Row-Level Security (`FORCE ROW LEVEL SECURITY`)** isoliert. Ein Mandant kann technisch niemals auf Datensätze eines anderen Mandanten zugreifen.

### Zwei-Faktor-Authentifizierung (2FA / TOTP)
Unter **Konto → Sicherheit** (`/account/security`) aktivieren Sie die Zwei-Faktor-Authentifizierung mit jeder gängigen Authenticator-App (z. B. Aegis, Bitwarden, Google/Microsoft Authenticator). Zusätzlich werden einmalige Notfall-Wiederherstellungscodes bereitgestellt.

### Verschlüsselung sensibler Zugangsdaten
Sensible Integrationen (z. B. SMTP-Passwörter, 2FA-Secrets, API-Tokens) werden in der Datenbank mit **AES-256-GCM** verschlüsselt gespeichert. Passwörter werden ausschließlich als **bcrypt**-Hash abgelegt.

### Revisionssicheres Audit-Log (`/audit`)
Alle kritischen Vorgänge werden mit Zeitstempel, Benutzer und kryptografischer **HMAC-SHA-256-Verkettung** protokolliert, sodass nachträgliche Änderungen an der Historie sofort erkannt werden.

## Datenschutz & Kontolöschung ([Art. 17 DSGVO](https://dsgvo-gesetz.de/art-17-dsgvo/) vs. [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html))

::: warning Gesetzliche Aufbewahrungspflicht vor Löschung
Nach [Art. 17 Abs. 3 lit. b DSGVO](https://dsgvo-gesetz.de/art-17-dsgvo/) tritt das Recht auf sofortige Löschung zurück, soweit gesetzliche Aufbewahrungspflichten (z. B. 8 bzw. 10 Jahre nach [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)) entgegenstehen. Sichern Sie vor einer Kontokündigung stets Ihren vollständigen **DATEV- und Beleg-Export** für Ihre eigene Archivierung!
:::
