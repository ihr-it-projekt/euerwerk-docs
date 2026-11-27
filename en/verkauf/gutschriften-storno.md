# Credit Notes & Cancellation Invoices

German tax law draws a strict distinction between a **cancellation invoice (commercial invoice correction / Stornorechnung)** and a **VAT credit note (umsatzsteuerliche Gutschrift)**. EÜRwerk supports both procedures cleanly separated.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 2 Satz 2 &amp; Abs. 4 Nr. 10 UStG</a> (VAT credit note / Gutschrift) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 UStG</a> (Adjustment of tax base) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14c.html" target="_blank" rel="noopener">§ 14c UStG</a> (Incorrectly stated VAT)
</div>

## The Important Legal Distinction

| Feature | Cancellation Invoice / Invoice Correction | VAT Credit Note (`/credit-notes`) |
| :--- | :--- | :--- |
| **Purpose** | Reversal or reduction of a previously issued outgoing invoice | Self-billing by the **recipient of the supply** (e.g., commissions, affiliate settlements) |
| **Issuer** | The supplying business | The customer / client (based on prior agreement) |
| **Mandatory designation** | "Stornorechnung" or "Rechnungskorrektur" (referencing the original invoice) | Mandatory term **"Gutschrift"** ([§ 14 Abs. 4 Nr. 10 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html)) |

::: warning Caution When Using the Term "Gutschrift"
Never use the German word **"Gutschrift"** for a simple invoice correction or refund, as the tax office may otherwise treat it as a self-billed invoice for a reverse supply ([§ 14c UStG](https://www.gesetze-im-internet.de/ustg_1980/__14c.html)). EÜRwerk therefore clearly labels cancellations as **Stornorechnung** (Cancellation Invoice).
:::

## Creating a Cancellation Invoice in EÜRwerk

1. Open the already enshrined invoice under `/invoices`.
2. Click **Cancel / Create Cancellation Invoice**.
3. EÜRwerk automatically generates a counter-document with negative amounts, its own sequential number, and an explicit reference to the original invoice number and original date.
4. Both documents remain immutably archived in accordance with [GoBD](/en/einstieg/gobd-grundlagen).

## Managing VAT Credit Notes (`/credit-notes`)

Under **Credit Notes**, you create and book genuine self-billed credit notes pursuant to [§ 14 Abs. 2 Satz 2 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html). This requires a prior agreement with the service provider as well as the correct entry of their tax number or VAT ID (USt-IdNr.).
