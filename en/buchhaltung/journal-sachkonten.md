# Double-Entry Bookkeeping, Accounting Journal & General Ledger Accounts

In addition to classic cash-basis income-surplus calculation (EÜR), EÜRwerk runs a complete **double-entry bookkeeping system** using **debit and credit (Soll und Haben)** based on **SKR03** or **SKR04** in the background.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__238.html" target="_blank" rel="noopener">§ 238 HGB</a> (Bookkeeping obligation &amp; principles of proper accounting) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a> (Maintenance of commercial books) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__140.html" target="_blank" rel="noopener">§ 140 AO</a> (Derivative bookkeeping obligation)
</div>

## 1. Accounting Journal (`/accounting/journal`)

The **Journal (Grundbuch)** lists all accounting entries chronologically:
- **Automatic journal entries**: Every enshrined invoice, voucher, payment, and depreciation automatically generates a balanced debit-to-credit journal entry.
- **Manual entries**: Authorized roles can record manual journal entries for reclassifications, private-use shares, accruals, or adjustments. EÜRwerk strictly enforces **Total Debits = Total Credits** (double-entry bookkeeping).
- **GoBD lock**: Enshrined entries are immutable and can only be corrected via a reversal entry (Generalumkehr).

## 2. General Ledger Accounts / Main Ledger (`/accounting/ledger`)

In the **General Ledger (Hauptbuch)**, you view all movements structured by individual general ledger accounts (e.g., `1200 Bank`, `8400 Revenue 19% VAT`, `4210 Rent` in SKR03, or the corresponding accounts in SKR04):
- Filter by fiscal year, period, and cost center
- Running account balance (opening balance, debit/credit turnover, closing balance)
- Direct jump from any journal entry to the linked original voucher (PDF / e-invoice)
