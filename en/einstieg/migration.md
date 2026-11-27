# Data Import & Migration

If you are switching to **EÜRwerk** from another accounting software or spreadsheets, the built-in import and migration wizards help you transfer master data and historical vouchers cleanly.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 5 AO</a> (Storage on data carriers &amp; system migration) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 Abs. 6 AO</a> (Data access after system migration)
</div>

## What to Keep in Mind When Switching Systems

Under GoBD (Section 9 "Data Access"), all tax-relevant data from the legacy system must remain **machine-evaluable** even after a software switch until the statutory retention period (8 or 10 years) expires.

- **Recommended switchover date**: Ideally at the **beginning of a new fiscal year (January 1)**. Switching mid-year is possible, but requires cleanly transferring prior balances or opening balance values.
- **Back up legacy data**: Always export a complete **DATEV / GDPdU archive** including all original vouchers before shutting down your legacy system.

## Import Options in EÜRwerk

| Area | Path in EÜRwerk | Supported Content |
| :--- | :--- | :--- |
| **Migration Wizard** | `/settings/migration` | Guided transfer of tenant data, vouchers, invoices, and contacts |
| **Contacts Import** | `/contacts/import` | CSV import of customers (debtors) and suppliers (creditors) including column mapping |
| **Items Import** | `/parts/import` | CSV import of products, services, units, tax rates, and prices |
| **Bank & PayPal Import** | `/banking` | CSV bank statements (Sparkasse, Deutsche Bank, Commerzbank, N26) as well as PayPal exports |

::: tip Keep Track of Ongoing Migrations
During a large data migration, EÜRwerk displays a status banner at the top of the screen so you can monitor progress and avoid triggering duplicate imports.
:::
