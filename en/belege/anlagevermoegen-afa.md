# Fixed Assets, Depreciation (AfA) & GWG

Assets that serve your business for more than one year (e.g., laptops, office furniture, machinery, vehicles) are not always deducted in full immediately in the year of acquisition, but are instead depreciated over their standard useful life (**Absetzung für Abnutzung – AfA**).

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__7.html" target="_blank" rel="noopener">§ 7 EStG</a> (Depreciation / AfA) ·
  <a href="https://www.gesetze-im-internet.de/estg/__6.html" target="_blank" rel="noopener">§ 6 Abs. 2 &amp; 2a EStG</a> (Low-value assets / GWG &amp; pool assets) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 Satz 5 EStG</a> (Fixed asset register)
</div>

## Value Thresholds at a Glance (Net Acquisition Cost)

| Category | Value Threshold (Net) | Treatment in EÜRwerk | Legal Foundation |
| :--- | :--- | :--- | :--- |
| **Immediate expense** | up to €250.00 | Immediate business expense without entry in the fixed asset register | [§ 6 Abs. 2 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Low-value assets (GWG)** | €250.01 to **€800.00** | Immediate write-off in the year of acquisition (recorded in the GWG register) | [§ 6 Abs. 2 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Pool asset (Sammelposten, optional)** | €250.01 to **€1,000.00** | Uniform depreciation over **5 years** at 20% per year | [§ 6 Abs. 2a EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Regular fixed asset (straight-line AfA)** | over €800.00 (or €1,000.00) | Monthly straight-line depreciation over the official AfA useful life (*pro rata temporis*) | [§ 7 Abs. 1 EStG](https://www.gesetze-im-internet.de/estg/__7.html) |

::: tip Digital AfA (Computers & Software)
For certain digital assets (computer hardware and operating/application software), the German tax authorities permit a shortened useful life of **1 year** via BMF decree.
:::

## Management in EÜRwerk (`/vouchers/assets`)

- **Create fixed asset**: Directly from a recorded expense voucher or manually under **Vouchers → Fixed Assets**.
- **Automatic depreciation schedule**: EÜRwerk calculates annual AfA installments on a pro-rata monthly basis starting from the month of acquisition pursuant to [§ 7 Abs. 1 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__7.html).
- **Anlage AVEÜR**: All recorded assets automatically flow into the official **fixed asset register for EÜR** (`/tax/aveuer`).
- **GWG Monitor & AfA Forecast**: In the Controlling section (`/reports/analytics/gwg-monitor` and `/reports/analytics/depreciation-forecast`), you keep track of thresholds and future depreciation.
