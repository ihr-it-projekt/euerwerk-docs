# Booking Categories, Cost Centers, Tags & Reverse Charge

Clean account assignment ensures that every income and expense item automatically lands in the correct line of your **Anlage EÜR**, **UStVA**, and **BWA**.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13b.html" target="_blank" rel="noopener">§ 13b UStG</a> (Tax liability of the recipient / Reverse Charge) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 5 EStG</a> (Non-deductible business expenses, e.g., business meals 70% / gifts €50)
</div>

## 1. Booking Categories (SKR03 / SKR04)

Every voucher is assigned to a booking category that is internally mapped to the appropriate general ledger account (SKR03 or SKR04) and the corresponding EÜR line item – for example:
- **Occupancy costs / Rent**, **Telephone & Internet**, **Software & Licenses**, **Travel expenses**, **Advertising & Marketing**
- **Partially deductible business expenses ([§ 4 Abs. 5 EStG](https://www.gesetze-im-internet.de/estg/__4.html))**:
  - **Business entertainment / meals (Bewirtungskosten)**: **70%** deductible for income tax purposes (input VAT is 100% deductible with a proper entertainment receipt).
  - **Gifts to business partners**: Deductible up to **€50.00 net** per recipient and year (raised from €35 to €50 as of 2024 under the Growth Opportunities Act) and must be recorded separately.

## 2. Reverse Charge on Foreign Invoices ([§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html))

If you receive a service invoice from a company in another EU country (e.g., Google Ireland, Meta, AWS, SaaS providers) or a non-EU country without German VAT shown, the **Reverse Charge procedure** generally applies:
- **Reverse tax liability**: As the recipient of the service, you owe the German VAT (19%) and report it in the UStVA (lines KZ 46/47).
- **Input VAT deduction**: If you are entitled to full input VAT deduction, you deduct the same amount as input VAT in the same UStVA (line KZ 67) – making it a zero-sum transaction for standard taxpayers.
- **Important for small business owners (Kleinunternehmer)**: Small business owners under [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) must also remit the 19% VAT to the tax office on Reverse Charge incoming invoices, but are **not** permitted to deduct input VAT!

## 3. Cost Centers & Tags

- **Cost centers** (`/reports/cost-centres`): Assign income and expenses to specific projects, business units, or branches to evaluate their profitability separately.
- **Tags**: Freely selectable keywords for quick filtering of invoices, vouchers, and contacts.
