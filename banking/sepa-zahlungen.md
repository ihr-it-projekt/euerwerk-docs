# Zahlungsvorschläge, SEPA-Überweisungen & Lastschriften

Über den Bereich **Zahlungen** (`/payments`) verwalten Sie fällige Lieferantenrechnungen, erstellen **SEPA-Zahlungsdateien** und behalten alle Zahlungsaufträge in einer lückenlosen Historie im Blick.

<div class="legal-box">
  <strong>Gesetzliche Grundlagen:</strong>
  <a href="https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260" target="_blank" rel="noopener">SEPA-Verordnung (EU) Nr. 260/2012</a> ·
  <a href="https://www.gesetze-im-internet.de/bgb/__675f.html" target="_blank" rel="noopener">§§ 675f ff. BGB</a> (Zahlungsdiensterahmenvertrag &amp; Autorisierung)
</div>

## 1. Zahlungsvorschläge (`/payments/proposals`)

EÜRwerk sammelt alle offenen, noch nicht bezahlten Eingangsbelege mit hinterlegter Lieferanten-IBAN und sortiert sie nach **Fälligkeit** und **Skontofrist**. So zahlen Sie pünktlich, nutzen Skonto optimal aus und vermeiden Mahngebühren.

## 2. SEPA-Überweisungen (`pain.001`)

Für einzelne oder gesammelte Überweisungen (`/payments/new`):
- **SEPA-XML-Export (`pain.001.001.09`)**: Laden Sie die standardisierte XML-Sammelüberweisung herunter und reichen Sie sie direkt in Ihrem Online-Banking ein.
- **Direkte Zahlungseinleitung (PSD2 / finAPI)**: Sofern für Ihr Bankkonto aktiviert, stoßen Sie die Überweisung direkt aus EÜRwerk an und geben sie per TAN/App bei Ihrer Bank frei.

## 3. SEPA-Lastschriften (`pain.008`)

Wenn Sie Forderungen per **SEPA-Basislastschrift** oder **SEPA-Firmenlastschrift** einziehen:
- Hinterlegen Sie unter **Zahlungen → Einstellungen** (`/payments/settings`) Ihre **Gläubiger-Identifikationsnummer** (erteilt durch die Deutsche Bundesbank).
- Verwalten Sie die **SEPA-Lastschriftmandate** (Mandatsreferenz und Unterschriftsdatum) direkt am Kundenkontakt.
- Erzeugen Sie SEPA-Lastschriftdateien im Format `pain.008` inkl. gesetzlicher Vorabankündigungsfrist (*Pre-Notification*).

## 4. Zahlungshistorie (`/payments/history`)

Alle erstellten Zahlungsaufträge, XML-Exporte und PSD2-Zahlungseinleitungen werden mit Status (`Entwurf`, `Eingereicht`, `Ausgeführt`, `Abgelehnt`) protokolliert und beim späteren Kontoabruf automatisch mit dem Bankumsatz abgeglichen.
