# Contacts (Customers & Suppliers)

Under **Contacts** (`/contacts`), you centrally manage all customers (debtors), suppliers (creditors), and business partners of your company.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27a.html" target="_blank" rel="noopener">§ 27a UStG</a> (VAT Identification Number / USt-IdNr.) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18e.html" target="_blank" rel="noopener">§ 18e UStG</a> (Verification procedure for VAT IDs) ·
  <a href="https://dsgvo-gesetz.de/art-6-dsgvo/" target="_blank" rel="noopener">Art. 6 Abs. 1 lit. b &amp; c GDPR</a> (Legal basis for processing customer data)
</div>

## Structure of a Contact in EÜRwerk

- **Role & account number**: Unique customer number (debtor, e.g., starting at `10000`) or supplier number (creditor, e.g., starting at `70000`) – directly compatible with the [DATEV Export](/en/steuern/ebilanz-steuerberater).
- **Addresses & contact persons**: Multiple addresses (billing and shipping address) as well as communication channels (email for invoice dispatch, phone, website).
- **Tax attributes**:
  - **VAT ID (USt-IdNr.)** for tax-exempt intra-Community supplies and Reverse Charge services (verify EU VAT IDs with qualified confirmation via the Federal Central Tax Office pursuant to [§ 18e UStG](https://www.gesetze-im-internet.de/ustg_1980/__18e.html)).
  - **Leitweg-ID** for public-sector contracting authorities in [XRechnung](/en/verkauf/e-rechnung).
  - **Default payment term, cash discount (Skonto) & payment method**.
- **Custom fields & categories**: Structure contacts by industry, customer group, or your own custom fields.

## CSV Import (`/contacts/import`)

Import existing customer and supplier lists via the guided CSV importer including column mapping and validation, without creating duplicate entries.
