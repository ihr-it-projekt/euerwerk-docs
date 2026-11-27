# Recurring Invoices (Subscriptions & Standing Invoices)

For regular services such as maintenance contracts, retainers, memberships, or rentals, you can create **recurring invoices** in EÜRwerk (templates under `/invoices/templates`) that are automatically generated according to your schedule.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 4 UStG</a> (Mandatory details &amp; service period) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13.html" target="_blank" rel="noopener">§ 13 Abs. 1 Nr. 1 UStG</a> (Accrual of VAT for partial performances)
</div>

## Setting Up a Recurring Invoice

1. **Define customer & line items**: Specify the recipient, service description, amounts, and tax rate once.
2. **Configure interval**: Choose the billing frequency (weekly, monthly, quarterly, semi-annually, or annually) along with a start date and optional end date.
3. **Dynamic placeholders**: Use placeholders for the respective service period (e.g., month/year) so that every generated invoice clearly satisfies the mandatory requirement under [§ 14 Abs. 4 Nr. 6 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html).
4. **Draft or automatic enshrining**: Decide whether each due invoice is initially created as a **draft** for review or directly enshrined and sent.

## Tax Specifics for Ongoing Services (Dauerleistungen)

For ongoing services (e.g., monthly software support), the service is deemed rendered upon expiration of the respective billing period ([§ 13 Abs. 1 Nr. 1a UStG](https://www.gesetze-im-internet.de/ustg_1980/__13.html)). By specifying the exact service period on each individual invoice, EÜRwerk ensures accurate period allocation in your [UStVA](/en/steuern/ustva-elster).
