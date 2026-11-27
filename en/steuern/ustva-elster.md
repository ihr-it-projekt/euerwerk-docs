# Advance VAT Return (UStVA) & ELSTER (ERiC)

Standard-taxed businesses periodically report their collected output VAT and deductible input VAT to the tax office via the **advance VAT return (Umsatzsteuer-Voranmeldung – UStVA)**. EÜRwerk calculates all line items automatically and supports official electronic transmission via **ELSTER (ERiC)**.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18.html" target="_blank" rel="noopener">§ 18 UStG</a> (Taxation procedure &amp; filing period) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Cash-basis VAT / Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__46.html" target="_blank" rel="noopener">§ 46 UStDV</a> (Permanent filing extension / Dauerfristverlängerung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13b.html" target="_blank" rel="noopener">§ 13b UStG</a> (Reverse Charge)
</div>

## Filing Periods & Deadlines ([§ 18 Abs. 1 & 2 UStG](https://www.gesetze-im-internet.de/ustg_1980/__18.html))

The filing period depends on the VAT payable in the preceding calendar year (updated thresholds from 2025 onward under the Bureaucracy Relief Act IV):

| Prior-Year VAT Payable | Filing Period | Regular Deadline | With Permanent Extension ([§ 46 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__46.html)) |
| :--- | :--- | :--- | :--- |
| over **€9,000** | Monthly | 10th of the following month | + 1 month (with 1/11 special prepayment) |
| **€2,000 to €9,000** | Quarterly | 10th after quarter-end | + 1 month (without special prepayment) |
| up to **€2,000** | Annually (exemption from UStVA possible) | With annual return | — |

::: info Cash-Basis (Ist) vs. Accrual-Basis (Soll) Taxation
- Under **cash-basis VAT (Ist-Versteuerung)** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html)), EÜRwerk includes your outgoing invoices only in the period in which **payment is received**.
- Under **accrual-basis VAT (Soll-Versteuerung)** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html)), the **service or invoice date** is decisive, regardless of payment receipt.
:::

## Transmission via ELSTER / ERiC (`/tax/ustva`)

1. **Preview & plausibility check**: EÜRwerk aggregates all tax-relevant entries into the official UStVA line codes (including KZ 81 for 19%, KZ 86 for 7%, KZ 66 for input VAT, KZ 46/47 for Reverse Charge).
2. **Test transmission**: Before live submission, you can run a validation via the official **ERiC worker** (ELSTER Rich Client of the German tax administration).
3. **Live transmission & transmission protocol**: After successful submission, the official transmission protocol including the transfer ticket is archived in compliance with GoBD.
