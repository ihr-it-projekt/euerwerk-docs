# Invoices & Statutory Mandatory Details

In the **Invoices** section (`/invoices`), you create, review, send, and archive your outgoing invoices in full compliance with GoBD.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 UStG</a> (Issuance of invoices) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14a.html" target="_blank" rel="noopener">§ 14a UStG</a> (Special cases / Reverse Charge / intra-Community supply) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__33.html" target="_blank" rel="noopener">§ 33 UStDV</a> (Small-amount invoices) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 UStG</a> (Adjustment of tax base)
</div>

## Mandatory Details of a Standard Invoice ([§ 14 Abs. 4 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html))

EÜRwerk automatically checks and populates all legally required invoice components:

1. **Full name and address** of the supplying business and the recipient
2. **Tax number (Steuernummer)** or **VAT ID (USt-IdNr.)** of the supplying business
3. **Date of issue** (invoice date)
4. **Sequential, unique invoice number** (assigned via your number range)
5. **Quantity and type** of goods delivered or scope and type of services rendered
6. **Date of delivery or performance** (service date / service period)
7. **Consideration broken down by tax rates** (net, tax rate, tax amount, gross) as well as agreed discounts/cash discounts
8. **Tax exemption notice** (e.g., small business owner pursuant to [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html), intra-Community supply, or Reverse Charge pursuant to [§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html))

## Small-Amount Invoices up to €250 Gross ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html))

For invoices whose total amount does not exceed **€250 (including VAT)**, simplified details suffice: name and address of the supplier, date of issue, quantity and type of supply, and the gross amount together with the applicable tax rate (or tax exemption notice).

## Workflow in EÜRwerk

1. **Create draft** (`/invoices/new`): Select customer, enter line items, tax rates (19%, 7%, 0% tax-exempt / Reverse Charge), payment term, and optional cash discount (Skonto).
2. **Check preview**: The live preview shows the finished print layout including letterhead and EPC QR code (GiroCode).
3. **Enshrine (*Festschreiben*)**: Enshrining assigns the final invoice number, stores the PDF or e-invoice immutably in object storage (S3), and locks the document against editing.
4. **Send**: Directly via email (optionally with embedded ZUGFeRD XML or XRechnung) or as a PDF download.
5. **Record payment**: Manually or automatically via banking payment reconciliation.

## Correcting an Invoice (Cancellation Invoice)

If an already enshrined invoice needs to be corrected (e.g., wrong amount or wrong address), create a **cancellation invoice (Stornorechnung)** directly from the invoice in EÜRwerk. This completely reverses the original invoice for accounting purposes ([§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html)) while preserving seamless GoBD traceability. You then create a new, corrected invoice.
