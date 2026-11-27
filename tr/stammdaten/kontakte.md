# Kişiler (Müşteriler & Tedarikçiler)

**Kişiler** (`/contacts`) altında işletmenizin tüm müşterilerini (Debitoren), tedarikçilerini (Kreditoren) ve iş ortaklarını merkezi olarak yönetirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27a.html" target="_blank" rel="noopener">§ 27a UStG</a> (KDV Kimlik Numarası / USt-IdNr.) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18e.html" target="_blank" rel="noopener">§ 18e UStG</a> (USt-IdNr. doğrulama prosedürü) ·
  <a href="https://dsgvo-gesetz.de/art-6-dsgvo/" target="_blank" rel="noopener">Art. 6 Abs. 1 lit. b &amp; c DSGVO</a> (Müşteri verileri için hukuki dayanak)
</div>

## EÜRwerk'te Bir Kişinin Yapısı

- **Rol & Hesap Numarası**: Benzersiz müşteri numarası (Debitor, ör. `10000`'den başlayarak) veya tedarikçi numarası (Kreditor, ör. `70000`'den başlayarak) – [DATEV dışa aktarımı](/tr/steuern/ebilanz-steuerberater) ile doğrudan uyumludur.
- **Adresler & İrtibat Kişileri**: Birden fazla adres (fatura ve teslimat adresi) ile iletişim kanalları (fatura gönderimi için e-posta, telefon, web sitesi).
- **Vergisel Özellikler**:
  - Vergiden muaf AB içi teslimatlar ve Reverse Charge hizmetleri için **USt-IdNr.** (AB USt-IdNr. numaralarını [§ 18e UStG](https://www.gesetze-im-internet.de/ustg_1980/__18e.html) uyarınca Federal Merkezi Vergi Dairesi / BZSt nezdinde nitelikli olarak doğrulayın).
  - [XRechnung](/tr/verkauf/e-rechnung) kapsamındaki kamu kurumları için **Leitweg-ID**.
  - **Varsayılan ödeme vadesi, skonto & ödeme yöntemi**.
- **Özel Alanlar & Kategoriler**: Kişileri sektörlere, müşteri gruplarına veya kendi ek alanlarınıza göre yapılandırın.

## CSV İçe Aktarma (`/contacts/import`)

Mevcut müşteri ve tedarikçi listelerini, mükerrer kayıt oluşturmadan sütun eşleştirme ve doğrulama içeren rehberli CSV içe aktarıcı ile sisteme aktarabilirsiniz.
