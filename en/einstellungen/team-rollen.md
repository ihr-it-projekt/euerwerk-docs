# Tenants, Team & Role Concept

EÜRwerk is architected as **multi-tenant** from the ground up and separates permissions according to the principle of **Least Privilege**.

<div class="legal-box">
  <strong>Legal Foundations:</strong>
  <a href="https://dsgvo-gesetz.de/art-32-dsgvo/" target="_blank" rel="noopener">Art. 32 GDPR</a> (Access control &amp; security of processing) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Traceability of booking authorizations)
</div>

## Available Roles (`/settings/users`)

| Role | Typical Users | Permissions |
| :--- | :--- | :--- |
| **`OWNER`** | Business owner / Managing director | Full access including tenant settings, team management, subscription, and account deletion |
| **`ADMIN`** | Commercial management | Full access to all functional modules and user management (without tenant deletion) |
| **`BOOKKEEPER`** | Bookkeeping / Back office | Invoices, vouchers, banking, contacts, items, reports, and tax preparation |
| **`ACCOUNTANT`** | External tax advisor | Read access to all accounting data as well as DATEV, EÜR, UStVA, and voucher exports |
| **`READ_ONLY`** | Auditor / Controlling | Read-only access without write or enshrining permissions |

## Inviting Team Members

1. Open **Settings → Users** (`/settings/users`).
2. Enter the person's email address and select the appropriate role.
3. EÜRwerk sends a time-limited, cryptographically signed invitation link (`/invitations/accept`).
4. Once accepted, all actions by the user are logged individually in the [Audit Log](/en/einstellungen/sicherheit-audit).
