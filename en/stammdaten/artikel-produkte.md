# Items, Products, Units & Inventory

In the **Items / Products** section (`/parts` or `/products`), you maintain recurring services, hourly rates, and merchandise for fast and error-free quoting and invoicing.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__12.html" target="_blank" rel="noopener">§ 12 UStG</a> (Tax rates: 19% standard rate &amp; 7% reduced rate) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__240.html" target="_blank" rel="noopener">§ 240 HGB</a> (Inventory / stocktaking for balance-sheet entities)
</div>

## Item Master Data

For each item or service, you store:
- **Item number (SKU)**, title, and detailed service description
- **Unit** (e.g., pcs, hours, days, flat rate, kg, m²)
- **Purchase price (EK)** and **sales price (VK)** (net or gross) – the basis for the automatic **Product Margin Analysis** (`/reports/analytics/product-margins`)
- **VAT rate** pursuant to [§ 12 UStG](https://www.gesetze-im-internet.de/ustg_1980/__12.html) (`19%`, `7%`, or `0%` tax-exempt)
- **Inventory tracking (optional)**: Enable stock management for physical goods to automatically update incoming and outgoing stock on invoices or delivery notes.

## Bulk Import (`/parts/import`)

Upload large product catalogs via CSV import and map item numbers, prices, units, and tax rates in a single step.
