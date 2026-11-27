# Cash Book & Cash Management

If your business receives cash payments or makes cash disbursements from a business cash register, you can maintain a **GoBD-compliant cash book** in EÜRwerk as a dedicated payment account under `/banking`.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 Satz 2 AO</a> (Daily recording of cash receipts and disbursements) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146a.html" target="_blank" rel="noopener">§ 146a AO</a> (Electronic recording systems / TSE) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146b.html" target="_blank" rel="noopener">§ 146b AO</a> (Cash inspection / Kassen-Nachschau)
</div>

## Strict Tax Authority Rules for Cash

During tax audits and unannounced **cash inspections (Kassen-Nachschauen)** ([§ 146b AO](https://www.gesetze-im-internet.de/ao_1977/__146b.html)), the tax office scrutinizes cash registers particularly closely. EÜRwerk helps you comply with the core obligations:

1. **Cash count capability (Kassensturzfähigkeit)**: The calculated cash balance in EÜRwerk must match the physical cash actually on hand in the register at all times.
2. **No negative cash balance**: A physical cash register can never fall below `€0.00`. EÜRwerk warns against or blocks entries that would result in a negative balance.
3. **Daily recording ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html))**: Cash receipts and cash disbursements must be recorded daily – including a clear voucher (receipt, self-issued voucher, or daily Z-report).
4. **Immutability**: Once enshrined, cash book entries cannot be deleted or overwritten, and may only be corrected via a traceable offsetting entry.

::: warning Note on Electronic Cash Registers (TSE)
If you use an electronic point-of-sale (POS) cash register, it is subject to the **Technical Security Device (TSE)** requirement under [§ 146a AO](https://www.gesetze-im-internet.de/ao_1977/__146a.html) as well as cash register registration with the tax office. EÜRwerk serves as an accounting cash book into which daily closings (Z-reports) are transferred, and does not replace a certified POS cash register.
:::
