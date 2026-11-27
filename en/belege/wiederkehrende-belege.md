# Recurring Vouchers & 10-Day Rule

For regular business expenses such as office rent, lease installments, internet/mobile phone contracts, insurance, or software subscriptions, create a one-time template under **Vouchers → Recurring** (`/vouchers/recurring`).

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 4 EStG</a> (Business expenses) ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 Abs. 2 EStG</a> (Cash-outflow principle &amp; 10-day rule)
</div>

## How It Works in EÜRwerk

- **Create template**: Define supplier, amount, tax rate, booking category (SKR03/SKR04), cost center, and interval (monthly, quarterly, annually).
- **Automatic voucher drafts**: On each due date, EÜRwerk creates a voucher draft. You simply attach the current monthly invoice (PDF / e-invoice) and enshrine the voucher.
- **Direct reconciliation**: In [Banking](/en/banking/zahlungsabgleich), EÜRwerk recognizes the recurring debit and automatically suggests the matching voucher for assignment.

## The 10-Day Rule at Year-End ([§ 11 Abs. 2 Satz 2 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

::: warning Important Exception to the Cash-Outflow Principle
For **regularly recurring expenses** (e.g., rent, telephone, advance VAT payments) that become **due** and are **paid** within **10 days before or after December 31** (i.e., from **December 22 to January 10**), tax allocation follows the calendar year to which they **economically belong** – not purely the payment date.

*Example*: January rent is debited on December 29 → it is deductible as a business expense only in the **new year**. The UStVA payment for December is debited on January 9 → it still counts toward the **old year**.
:::
