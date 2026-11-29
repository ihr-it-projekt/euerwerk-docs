# Overview of EÜRwerk

**EÜRwerk** is a GoBD-compliant web application for accounting and cash-basis income-surplus calculation (Einnahmenüberschussrechnung, EÜR) in the German legal and tax jurisdiction. It is designed for freelancers, sole proprietors, small business owners (Kleinunternehmer), and small enterprises.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 EStG</a> (Income-surplus calculation / EÜR) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__141.html" target="_blank" rel="noopener">§ 141 AO</a> (Bookkeeping obligation of certain taxpayers) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__241a.html" target="_blank" rel="noopener">§ 241a HGB</a> (Exemption from commercial bookkeeping obligation)
</div>

## Who Is Eligible for EÜR?

Simplified profit determination via **income-surplus calculation (EÜR)** pursuant to [§ 4 Abs. 3 EStG](https://www.gesetze-im-internet.de/estg/__4.html) is generally available to the following groups:

1. **Freelancers (Freiberufler)** within the meaning of [§ 18 EStG](https://www.gesetze-im-internet.de/estg/__18.html) – regardless of revenue or profit levels.
2. **Commercial businesses (Gewerbetreibende)** that are subject to neither commercial ([§ 241a HGB](https://www.gesetze-im-internet.de/hgb/__241a.html)) nor tax ([§ 141 AO](https://www.gesetze-im-internet.de/ao_1977/__141.html)) bookkeeping obligations (currently: revenue not exceeding €800,000 **and** profit not exceeding €80,000 per calendar year).
3. **Small business owners (Kleinunternehmer)** pursuant to [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html).

::: tip Double-Entry Bookkeeping Included
Should your business become subject to balance-sheet accounting or prepare balance sheets voluntarily, EÜRwerk also supports the accounting journal, general ledger accounts (SKR03/SKR04), trial balances (SuSa), income statement (GuV), balance sheet, and E-Bilanz preparation.
:::

## Core Areas of EÜRwerk

- **Sales & E-Invoicing**: Quotes, orders, delivery notes, invoices with ZUGFeRD 2.2 & XRechnung, credit notes, and dunning.
- **Vouchers & Fixed Assets**: Digital voucher upload with OCR extraction, SHA-256 duplicate detection, and fixed asset accounting (AfA, GWG, Anlage AVEÜR).
- **Banking & Payments**: PSD2 bank retrieval (finAPI – currently not yet active), CSV/PayPal import, automatic payment reconciliation, SEPA export, and cash book.
- **Taxes & Reports**: Anlage EÜR, UStVA transmission via ELSTER (ERiC), BWA, DATEV export, and controlling analytics.

## Further Reading

- [First Steps & Setup](/en/einstieg/erste-schritte)
- [GoBD & Enshrining](/en/einstieg/gobd-grundlagen)
