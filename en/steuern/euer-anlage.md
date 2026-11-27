# Income-Surplus Calculation (Anlage EÜR & AVEÜR)

The **income-surplus calculation (Einnahmenüberschussrechnung – EÜR)** determines taxable profit as the surplus of business income over business expenses. EÜRwerk prepares all figures directly according to the structure of the official **Anlage EÜR** (`/tax/euer`) and **Anlage AVEÜR** (`/tax/aveuer`).

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 EStG</a> (Profit determination via EÜR) ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Cash-inflow and cash-outflow principle) ·
  <a href="https://www.gesetze-im-internet.de/estdv_1955/__60.html" target="_blank" rel="noopener">§ 60 Abs. 4 EStDV</a> (Electronic transmission obligation)
</div>

## The Cash-Inflow and Cash-Outflow Principle ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

- **Business income** is recorded in the calendar year in which it actually **flowed in** (receipt of payment in your bank account or cash register).
- **Business expenses** are deducted in the calendar year in which they actually **flowed out** (payment outflow).
- **Exception – 10-day rule ([§ 11 Abs. 1 Satz 2 & Abs. 2 Satz 2 EStG](https://www.gesetze-im-internet.de/estg/__11.html))**: Regularly recurring payments (e.g., rent, advance VAT payments, insurance) that become due and are paid shortly (up to 10 days) before or after the turn of the year are allocated to the year to which they economically belong.
- **Exception – Fixed assets**: Acquisition costs of depreciable fixed assets above the GWG threshold are spread via [depreciation (AfA)](/en/belege/anlagevermoegen-afa).

## Electronic Transmission Obligation ([§ 60 Abs. 4 EStDV](https://www.gesetze-im-internet.de/estdv_1955/__60.html))

Anlage EÜR must generally be submitted **electronically using the officially prescribed data format** via ELSTER to the tax office.

## Structure in EÜRwerk

1. **Select period**: Choose the desired assessment year under **Taxes → Anlage EÜR**.
2. **Line-by-line inspection**: Click any official EÜR line code to drill down to the underlying individual entries (invoices, vouchers, depreciation).
3. **Anlage AVEÜR**: The accompanying fixed asset register is automatically generated under `/tax/aveuer` from your [fixed assets](/en/belege/anlagevermoegen-afa).
4. **Export / Transmission**: Export as a structured report for your tax advisor or prepare directly for ELSTER.
