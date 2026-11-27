# E-Invoice (ZUGFeRD 2.2 & XRechnung)

EÜRwerk supports both the **creation** and the **receipt and validation** of structured electronic invoices in accordance with the European standard **EN 16931**.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 1 UStG</a> (Definition of electronic invoice) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27.html" target="_blank" rel="noopener">§ 27 Abs. 38 UStG</a> (Transitional rules 2025–2028) ·
  <a href="https://www.gesetze-im-internet.de/erechv/" target="_blank" rel="noopener">E-Invoicing Ordinance (ERechV)</a> (public contracting authorities)
</div>

## Rules for B2B Invoices in Germany Since 2025

Under the Growth Opportunities Act (Wachstumschancengesetz), **e-invoicing** has been made mandatory for domestic business-to-business (**B2B**) transactions:

- **Since January 1, 2025 (Receipt obligation)**: Every domestic business – including small business owners (Kleinunternehmer) – must be able to receive structured e-invoices (ZUGFeRD / XRechnung) and archive them in their original format in compliance with GoBD.
- **Transitional periods for issuing ([§ 27 Abs. 38 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html))**:
  - Until **December 31, 2026**: Paper and PDF invoices ("other invoices") remain generally permitted in B2B (for PDF, subject to recipient consent).
  - Until **December 31, 2027**: Businesses with prior-year revenue up to **€800,000** may continue issuing other invoices.
  - From **January 1, 2028**: Full e-invoicing obligation for taxable domestic B2B transactions.
- **Exemptions**: Small-amount invoices up to €250 ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html)), travel tickets ([§ 34 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__34.html)), and tax-exempt supplies under § 4 Nr. 8–29 UStG. Small business owners pursuant to [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) are also exempt from the **issuance** obligation (though not from the receipt obligation).

## Supported Formats in EÜRwerk

| Format | Structure | Typical Use Case |
| :--- | :--- | :--- |
| **ZUGFeRD 2.2 (EN 16931 / Comfort)** | Hybrid PDF/A-3 with embedded structured XML file (`factur-x.xml`) | B2B standard – both human-readable (PDF) and machine-readable (XML) |
| **XRechnung (CII & UBL)** | Pure XML file conforming to the KoSIT standard | Public-sector clients (federal, state, municipal) including **Leitweg-ID** |

## Receiving & Visualizing E-Invoices

Simply upload incoming ZUGFeRD PDFs or XRechnung XML files in the **Vouchers** section (`/vouchers/new`):
- EÜRwerk automatically detects the structured XML, extracts all header, line-item, and tax data accurately without OCR loss, and renders a human-readable view in the built-in **E-Invoice Viewer**.
- The original XML file is stored unaltered in object storage ([§ 147 Abs. 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)).
