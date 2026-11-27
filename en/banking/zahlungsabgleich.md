# Payment Reconciliation, Partial Payments, Cash Discounts & Internal Transfers

With **payment reconciliation**, you link imported bank or PayPal transactions directly to your open outgoing invoices and incoming vouchers.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Cash-inflow and cash-outflow principle) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 Abs. 1 UStG</a> (VAT adjustment for cash discounts / payment deductions)
</div>

## Automatic Matching Suggestions

EÜRwerk analyzes every new bank transaction based on:
- **Invoice or voucher number** in the payment reference
- **Amount** (exact match or standard cash discount rates such as 2% / 3%)
- **Name / IBAN** of the customer or supplier

Matching candidates are suggested directly for confirmation. Once confirmed, the document status automatically changes to **Paid** (`PAID`) with the bank's exact value date.

## Properly Booking Special Cases

| Case | Treatment in EÜRwerk | Tax Effect |
| :--- | :--- | :--- |
| **Partial payment** | Assign transaction as a partial payment; the remaining open balance stays visible under *Open Items* | Under EÜR / cash-basis VAT, only the partial amount actually received becomes tax-effective |
| **Cash discount (Skonto) / deduction** | Mark the difference as **Skonto** during reconciliation | Reduces the consideration and automatically adjusts output or input VAT pursuant to [§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html) |
| **Batch payment** | Split a single bank transaction across multiple invoices or vouchers simultaneously | Each assigned document is individually marked as paid |
| **Cash transit / Internal transfer** | Mark transfers between two of your own accounts (e.g., checking account ↔ PayPal or bank ↔ cash register) as **Internal Transfer** | Profit-neutral – no double-counted income or expense! |
| **Private withdrawal / deposit** | Flag private account movements on a mixed-use account accordingly | No effect on profit (EÜR) or VAT |
