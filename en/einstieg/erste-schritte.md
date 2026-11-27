# First Steps & Setup

After registering and confirming your email address, you can set up your tenant in **EÜRwerk** in just a few minutes.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__19.html" target="_blank" rel="noopener">§ 19 UStG</a> (Small business regulation / Kleinunternehmerregelung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Cash-basis VAT / Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__138.html" target="_blank" rel="noopener">§ 138 AO</a> (Notification of business activity)
</div>

## 1. Enter Company Master Data

Open **Settings → Company** (`/settings/company`) and enter your mandatory details:

- **Company name / First and last name** and legal form
- **Complete address** (appears as the sender on all invoices pursuant to [§ 14 Abs. 4 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html))
- **Tax number (Steuernummer)** and/or **VAT ID (USt-IdNr.)** pursuant to [§ 27a UStG](https://www.gesetze-im-internet.de/ustg_1980/__27a.html)
- **Bank details (IBAN / BIC)** for the payment notice on invoices and SEPA QR codes

## 2. Select Taxation Method & Chart of Accounts

Under **Settings → Accounting** (`/settings/accounting`), configure your basic tax settings:

### Small Business Regulation vs. Standard Taxation
- **Small business owner ([§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html))**: Enable this option if your total revenue did not exceed €25,000 in the previous year and does not exceed €100,000 in the current calendar year (thresholds from 2025 onward under the Annual Tax Act 2024). EÜRwerk will then omit VAT and automatically insert the statutory notice on invoices.
- **Standard taxation**: Choose between **cash-basis VAT (Ist-Versteuerung)** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html) – VAT becomes due upon receipt of payment) and **accrual-basis VAT (Soll-Versteuerung)** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html) – VAT becomes due upon performance/invoicing).

### Chart of Accounts (SKR03 / SKR04)
Select the standard chart of accounts that matches your tax advisor:
- **SKR03**: Process-oriented structure (widely used for EÜR and freelancers).
- **SKR04**: Financial-statement structure (organized according to balance sheet/P&L pursuant to [§ 266 HGB](https://www.gesetze-im-internet.de/hgb/__266.html)).

## 3. Configure Number Ranges & Letterhead

Under **Settings → Documents** (`/settings/documents`) and **Settings → Letterhead** (`/settings/letterhead`), define:
- Sequential number ranges for invoices, quotes, orders, credit notes, and customers (e.g. `RE-{YYYY}-{0001}`).
- Your PDF letterhead as a background for print and e-invoice PDFs.

::: warning Important for Initial Configuration
Do not change the taxation method or chart of accounts in the middle of an active fiscal year after entries have already been enshrined; only make changes at the turn of the year or after consulting your tax advisor.
:::
