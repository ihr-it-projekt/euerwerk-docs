# Dunning & Default Interest

If an outgoing invoice remains unpaid after its payment due date, the **Dunning** module in EÜRwerk (`/invoices/reminders`) helps you enforce your claim in a legally compliant manner.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/bgb/__286.html" target="_blank" rel="noopener">§ 286 BGB</a> (Debtor default) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__288.html" target="_blank" rel="noopener">§ 288 BGB</a> (Default interest &amp; €40 default fee) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__247.html" target="_blank" rel="noopener">§ 247 BGB</a> (Base interest rate of the Deutsche Bundesbank)
</div>

## When Does Payment Default Occur? ([§ 286 BGB](https://www.gesetze-im-internet.de/bgb/__286.html))

- **With a calendar-based due date**: If a specific date is agreed on the invoice (e.g., *"payable by May 15"*), default occurs automatically on the following day pursuant to [§ 286 Abs. 2 Nr. 1 BGB](https://www.gesetze-im-internet.de/bgb/__286.html) – even without a prior reminder.
- **30-day rule**: Default occurs no later than **30 days after the due date and receipt** of the invoice ([§ 286 Abs. 3 BGB](https://www.gesetze-im-internet.de/bgb/__286.html)). For consumers (B2C), however, this only applies if the invoice explicitly pointed out this legal consequence!

## Statutory Default Interest & Flat Fee ([§ 288 BGB](https://www.gesetze-im-internet.de/bgb/__288.html))

| Customer Group | Statutory Default Interest Rate | Default Flat Fee |
| :--- | :--- | :--- |
| **Consumers (B2C)** | **5 percentage points** above the base interest rate ([§ 288 Abs. 1 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | No statutory flat fee (only actual dunning costs incurred after default) |
| **Businesses (B2B)** | **9 percentage points** above the base interest rate ([§ 288 Abs. 2 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | **€40.00 flat fee** ([§ 288 Abs. 5 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) |

::: info VAT on Dunning Fees & Default Interest
Genuine default interest, dunning fees, and the €40 flat fee are classified as **damages (Schadensersatz)** under tax law and are therefore **not subject to VAT** (do not charge VAT on dunning fees).
:::

## Dunning Levels in EÜRwerk

1. **Payment reminder (Level 0/1)**: Friendly notice without fees after the payment deadline expires.
2. **1st and 2nd dunning notice**: Configurable payment deadline, automatic daily calculation of default interest, and optional dunning fees / B2B flat fee.
3. **Final notice / Handover**: Clear final deadline before initiating judicial dunning proceedings or debt collection.
4. **Dispatch & logging**: All generated reminders are archived as PDFs and logged directly against the invoice.
