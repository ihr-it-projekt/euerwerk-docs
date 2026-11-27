# Recording Vouchers, OCR & Duplicate Check

Under **Vouchers** (`/vouchers`), you record all incoming invoices, receipts, and other income or expense vouchers.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Voucher requirement &amp; bookkeeping rules) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__15.html" target="_blank" rel="noopener">§ 15 UStG</a> (Input VAT deduction) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 4 EStG</a> (Business expenses)
</div>

## Requirements for Input VAT Deduction ([§ 15 Abs. 1 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__15.html))

To claim the VAT shown on an incoming invoice as **input VAT (Vorsteuer)**, the following conditions must be met:
1. The supply was rendered by another business for your business.
2. You hold a proper invoice containing all mandatory details pursuant to [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) (or pursuant to [§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html) for amounts up to €250 gross).
3. You are **not** exempt from VAT as a small business owner under [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html).

## Automatic Extraction (E-Invoice & OCR)

When uploading a voucher (PDF, PNG, JPG, or XML), EÜRwerk automatically selects the best extraction method:
- **ZUGFeRD / XRechnung**: Structured XML data is imported directly and without loss.
- **PDF & image files**: Built-in optical character recognition (OCR) reads the invoice date, supplier, invoice number, net/gross amount, and tax rate and pre-fills the form.
- **Bulk upload**: Multiple vouchers can be uploaded simultaneously and reviewed one after another in the split-screen voucher viewer.

## Automatic Duplicate Detection (SHA-256)

For every uploaded file, EÜRwerk calculates a cryptographic **SHA-256 checksum**. If the same voucher is accidentally uploaded a second time, EÜRwerk warns you immediately and prevents duplicate business expenses or double input VAT deductions.

## Enshrining a Voucher

After verifying the amount, booking category (SKR03/SKR04), tax rate (including Reverse Charge under [§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html)), and cost center, the voucher is enshrined and immutably archived in object storage.
