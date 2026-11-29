# Bank Accounts, PSD2 Connection & Bank Statement Import

In the **Banking** section (`/banking`), you connect your business accounts to EÜRwerk, import account transactions, and reconcile them directly with open invoices and vouchers.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 AO</a> (Complete &amp; timely recording) ·
  <a href="https://www.gesetze-im-internet.de/zag_2018/" target="_blank" rel="noopener">Payment Services Supervision Act – ZAG (PSD2)</a> ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Cash-inflow and cash-outflow principle)
</div>

## Supported Methods for Importing Bank Data

### 1. Direct PSD2 Bank Connection via finAPI *(currently not yet active)*

::: warning Note: finAPI is not yet enabled
The direct PSD2 bank connection via **finAPI** is technically prepared in EÜRwerk, but is **currently not yet active**. Until activation, please use the **CSV bank statement import** or **PayPal import** (see below).
:::

- **Regulated interface**: Once activated, account access takes place via the BaFin-regulated PSD2 interface through **finAPI** with Strong Customer Authentication (SCA / 2FA at your bank).
- **Security**: EÜRwerk never stores your online banking PIN. Access tokens are stored encrypted (AES-256-GCM).
- **Automatic retrieval**: New transactions are synchronized regularly and checked for duplicates.

### 2. CSV Bank Statement Import
For banks without an active PSD2 connection, EÜRwerk supports predefined and custom CSV profiles, including for:
- **Sparkasse** (CAMT-CSV / MT940-CSV)
- **Deutsche Bank**, **Commerzbank**, **N26**, and other German banks
- **PayPal** (direct API integration as well as CSV export)

### 3. Reviewing Duplicates & Incomplete Entries
Under **Banking → Duplicates** (`/banking/duplicates`) and **Banking → Incomplete** (`/banking/incomplete`), you identify and clean up duplicate import rows or unassigned transactions before generating your UStVA or EÜR.

## Significance for the Cash-Inflow/Outflow Principle ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

In cash-basis accounting (EÜR), the decisive date is generally the **value date / payment date** on the bank account – not the invoice date. Through direct reconciliation between bank transactions and invoices/vouchers, EÜRwerk automatically sets the tax-accurate payment date.
