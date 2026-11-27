# GoBD & Enshrining (Festschreibung)

The **Principles for the Proper Management and Storage of Books, Records, and Documents in Electronic Form and for Data Access (GoBD)** form the legal foundation of all digital accounting in Germany. EÜRwerk implements these requirements rigorously at the technical level.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__145.html" target="_blank" rel="noopener">§ 145 AO</a> (General requirements) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Bookkeeping rules) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 AO</a> (Retention &amp; data access) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a>
</div>

## The Six Core Principles of GoBD

1. **Traceability and Verifiability**: No booking without a voucher; every business transaction can be traced seamlessly from the original voucher through to the EÜR/UStVA.
2. **Completeness**: All tax-relevant business transactions are recorded without gaps.
3. **Accuracy**: Amounts, tax rates, and account assignments reflect the actual economic reality.
4. **Timely Recording**: Cash receipts and disbursements must be recorded daily ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)); non-cash transactions promptly (typically within 10 days or by the end of the following month for periodic recording).
5. **Orderliness**: Systematic filing by general ledger accounts, cost centers, and chronological sequence.
6. **Immutability**: Once enshrined, entries may no longer be altered or deleted without leaving a trace ([§ 146 Abs. 4 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)).

## The Enshrining Principle (*Enshrine*) in EÜRwerk

In EÜRwerk, invoices and vouchers follow a clearly separated lifecycle:

| Status | Editable? | Deletable? | GoBD Significance |
| :--- | :---: | :---: | :--- |
| **Draft (`DRAFT`)** | Yes | Yes | Preparation phase, no tax-relevant dispatch yet |
| **Enshrined (`ENSHRINED` / `OPEN` / `PAID`)** | **No** | **No** | Immutably locked, hash-protected, audit-proof archived |
| **Cancelled (`CANCELLED`)** | **No** | **No** | Correction exclusively via an offsetting cancellation invoice / reversal entry |

::: danger No Retroactive Deletion of Enshrined Documents
Once an invoice or voucher has been enshrined, EÜRwerk locks all tax-relevant fields (amounts, date, recipient, tax rate, line items) both in the user interface and at the database level. In accordance with GoBD, errors are corrected exclusively via a **cancellation invoice (Stornorechnung)**.
:::

## Cryptographic Audit Log

Every security- and accounting-relevant action (creating, enshrining, posting payments, cancelling, exporting) is recorded in a **cryptographically chained audit log** (HMAC-SHA-256 hash chain). Any tampering with earlier entries would immediately break the verification chain.

## Statutory Retention Periods ([§ 147 Abs. 3 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html))

- **10 years**: Books, records, inventories, annual financial statements, EÜR, accounting vouchers, procedural documentation.
- **8 years**: Incoming and outgoing invoices (reduced from 10 to 8 years effective January 1, 2025 under the Bureaucracy Relief Act IV – [§ 147 Abs. 3 Satz 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html) & [§ 14b Abs. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html)).
- **6 years**: Received and sent commercial or business correspondence (e.g., quotes, order confirmations).

Each retention period begins at the end of the calendar year in which the document was created.
