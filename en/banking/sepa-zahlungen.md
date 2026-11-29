# Payment Proposals, SEPA Credit Transfers & Direct Debits

In the **Payments** section (`/payments`), you manage due supplier invoices, generate **SEPA payment files**, and track all payment orders in a complete history.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260" target="_blank" rel="noopener">SEPA Regulation (EU) No 260/2012</a> ·
  <a href="https://www.gesetze-im-internet.de/bgb/__675f.html" target="_blank" rel="noopener">§§ 675f ff. BGB</a> (Payment services framework contract &amp; authorization)
</div>

## 1. Payment Proposals (`/payments/proposals`)

EÜRwerk collects all open, unpaid incoming vouchers with a stored supplier IBAN and sorts them by **due date** and **cash discount deadline**. This helps you pay on time, make optimal use of cash discounts, and avoid dunning fees.

## 2. SEPA Credit Transfers (`pain.001`)

For single or batch credit transfers (`/payments/new`):
- **SEPA XML export (`pain.001.001.09`)**: Download the standardized XML batch transfer file and upload it directly to your online banking portal.
- **Direct payment initiation (PSD2 / finAPI – currently not yet active)**: Direct payment initiation via **finAPI** is currently not yet enabled. Until then, please use the **SEPA XML export (`pain.001`)** above for your online banking portal.

## 3. SEPA Direct Debits (`pain.008`)

When collecting receivables via **SEPA Core Direct Debit** or **SEPA B2B Direct Debit**:
- Enter your **Creditor Identifier (Gläubiger-Identifikationsnummer)** (issued by the Deutsche Bundesbank) under **Payments → Settings** (`/payments/settings`).
- Manage **SEPA direct debit mandates** (mandate reference and signature date) directly on the customer contact.
- Generate SEPA direct debit files in `pain.008` format including the mandatory advance notice period (*Pre-Notification*).

## 4. Payment History (`/payments/history`)

All created payment orders, XML exports, and PSD2 payment initiations are logged with their status (`Draft`, `Submitted`, `Executed`, `Rejected`) and automatically reconciled with the bank transaction upon subsequent account retrieval.
