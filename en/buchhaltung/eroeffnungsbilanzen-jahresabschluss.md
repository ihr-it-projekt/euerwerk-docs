# Opening Balances, Year-End Closing & Period Lock

At the start and end of a fiscal year, **opening balance values (EB-Werte)** and a clean **year-end closing** ensure that balance-sheet accounts carry forward seamlessly and closed periods are protected against accidental changes.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__242.html" target="_blank" rel="noopener">§ 242 HGB</a> (Obligation to prepare opening balance sheet &amp; annual financial statements) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__252.html" target="_blank" rel="noopener">§ 252 Abs. 1 Nr. 1 HGB</a> (Balance sheet continuity: closing balance = opening balance of the following year)
</div>

## 1. Recording Opening Balances (`/accounting/opening-balances`)

When starting fresh with EÜRwerk or migrating from another software, enter the starting balances of your balance-sheet accounts here (e.g., bank accounts, cash, receivables, payables, fixed assets, equity) against the **balance carryforward account** (`9000` in SKR03/SKR04).

## 2. Year-End Closing & Balance Carryforward (`/accounting/year-end`)

The guided year-end closing wizard in EÜRwerk checks step by step:
1. **Completeness**: Open voucher drafts, unassigned bank transactions, and unposted [depreciation (AfA) installments](/en/belege/anlagevermoegen-afa).
2. **Profit determination**: Closing of income and expense accounts (P&L / EÜR) and calculation of net profit or net loss for the year.
3. **Balance carryforward (balance sheet continuity under [§ 252 Abs. 1 Nr. 1 HGB](https://www.gesetze-im-internet.de/hgb/__252.html))**: Closing balances of balance-sheet accounts are automatically carried forward as opening balances into the new fiscal year.
4. **Period lock**: The closed fiscal year is locked so that retroactive entries cannot accidentally distort your already submitted UStVA or your EÜR/balance sheet.
