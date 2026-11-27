# REST-API v1, OpenAPI (Scalar) & Webhooks

EÜRwerk stellt eine vollständig typisierte **REST-API (`/api/v1/...`)** sowie **ausgehende Webhooks** bereit, um Shopsysteme, CRM-Tools oder eigene Automatisierungen anzubinden.

## 1. Interaktive OpenAPI 3.1 Dokumentation (Scalar)

Die vollständige, stets aktuelle API-Spezifikation ist direkt in Ihrer EÜRwerk-Instanz verfügbar:
- **Interaktive Oberfläche (Scalar)**: `/api/docs` (bzw. Weiterleitung über `/docs`)
- **OpenAPI-Schema (JSON)**: `/api/openapi.json`

Alle Eingaben der API werden serverseitig strikt mit **Zod** validiert; sämtliche Endpunkte unterliegen derselben Mandantentrennung (Row-Level Security) und den GoBD-Festschreibungsregeln wie die Weboberfläche.

## 2. API-Tokens verwalten (`/account/api-tokens`)

- Erstellen Sie unter **Konto → API-Tokens** persönliche Zugriffstoken mit sprechendem Namen und optionalem Ablaufdatum.
- **Sicherheit**: Der Klartext-Token wird genau **einmal** bei der Erstellung angezeigt und in der Datenbank ausschließlich als kryptografischer Hash gespeichert.
- Übergeben Sie den Token im HTTP-Header:

```http
Authorization: Bearer <IHR_API_TOKEN>
```

## 3. Ausgehende Webhooks (`/account/webhooks`)

Lassen Sie externe Systeme in Echtzeit benachrichtigen, sobald Ereignisse in EÜRwerk eintreten (z. B. `invoice.enshrined`, `invoice.paid`, `voucher.created`):
- **Kryptografische Signatur**: Jeder Webhook-Aufruf wird mit einem pro Endpunkt hinterlegten Geheimnis (HMAC-SHA-256) signiert, sodass Ihr Empfängerserver die Echtheit des unveränderten Raw-Bodys prüfen kann.
- **SSRF-Schutz**: EÜRwerk blockiert ausgehende Webhook-Ziele auf private oder interne Netzwerke (Loopback, RFC 1918, Cloud-Metadaten).
- **Wiederholungsversuche & Zustellprotokoll**: Fehlgeschlagene Zustellungen werden protokolliert und automatisch erneut versucht.
