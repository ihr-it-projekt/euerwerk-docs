# Kiracılar, Ekip & Rol Konsepti

EÜRwerk baştan itibaren **çok kiracılı (mandantenfähig)** olarak tasarlanmıştır ve yetkileri en az ayrıcalık ilkesine (*Least Privilege*) göre ayırır.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://dsgvo-gesetz.de/art-32-dsgvo/" target="_blank" rel="noopener">Art. 32 DSGVO</a> (Erişim kontrolü &amp; işlemenin güvenliği) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Kayıt yetkilerinin izlenebilirliği)
</div>

## Kullanılabilir Roller (`/settings/users`)

| Rol | Tipik Kullanıcılar | Yetkiler |
| :--- | :--- | :--- |
| **`OWNER`** | İşletme Sahibi / Genel Müdür | Kiracı ayarları, ekip yönetimi, abonelik ve hesap silme dâhil tam erişim |
| **`ADMIN`** | Ticari Yönetim | Tüm iş modüllerine ve kullanıcı yönetimine tam erişim (kiracı silme hariç) |
| **`BOOKKEEPER`** | Muhasebe / Backoffice | Faturalar, belgeler, bankacılık, kişiler, ürünler, raporlar ve vergi hazırlığı |
| **`ACCOUNTANT`** | Dış Mali Müşavir | Tüm muhasebe verileri üzerinde okuma yetkisi ile DATEV, EÜR, UStVA ve belge dışa aktarımları |
| **`READ_ONLY`** | Denetçi / Controlling | Yazma veya kesinleştirme yetkisi olmadan salt okuma erişimi |

## Ekip Üyelerini Davet Etme

1. **Ayarlar → Kullanıcılar** (`/settings/users`) bölümünü açın.
2. Kişinin e-posta adresini girin ve uygun rolü seçin.
3. EÜRwerk süreli ve kriptografik olarak imzalanmış bir davet bağlantısı gönderir (`/invitations/accept`).
4. Davet kabul edildikten sonra kullanıcının tüm işlemleri bireysel olarak [Denetim Günlüğü](/tr/einstellungen/sicherheit-audit) içinde kaydedilir.
