# Banka Hesapları, PSD2 Bağlantısı & Hesap Ekstresi İçe Aktarma

**Bankacılık** (`/banking`) bölümü üzerinden ticari banka hesaplarınızı EÜRwerk'e bağlar, hesap hareketlerini içe aktarır ve bunları doğrudan açık fatura ve belgelerle eşleştirirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 AO</a> (Eksiksiz &amp; zamanında kayıt) ·
  <a href="https://www.gesetze-im-internet.de/zag_2018/" target="_blank" rel="noopener">Ödeme Hizmetleri Denetim Yasası – ZAG (PSD2)</a> ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Nakit giriş ve çıkış ilkesi)
</div>

## Hesap Verilerini Aktarmanın Desteklenen Yolları

### 1. finAPI Üzerinden Doğrudan PSD2 Banka Bağlantısı *(şu anda henüz aktif değil)*

::: warning Uyarı: finAPI henüz etkinleştirilmedi
**finAPI** üzerinden doğrudan PSD2 banka bağlantısı EÜRwerk içinde teknik olarak hazırlanmıştır ancak **şu anda henüz aktif değildir**. Etkinleştirilene kadar lütfen aşağıdaki **CSV hesap özeti içe aktarma** veya **PayPal içe aktarma** seçeneklerini kullanın.
:::

- **Denetlenen arayüz**: Etkinleştirildikten sonra hesap erişimi, bankanız nezdinde güçlü müşteri kimlik doğrulaması (SCA / 2FA) ile BaFin denetimindeki PSD2 arayüzü (**finAPI**) üzerinden gerçekleşir.
- **Güvenlik**: EÜRwerk çevrimiçi bankacılık PIN'inizi asla saklamaz. Erişim belirteçleri (token) şifreli (AES-256-GCM) olarak tutulur.
- **Otomatik çekim**: Yeni hareketler düzenli olarak senkronize edilir ve mükerrer kayıt kontrolünden geçirilir.

### 2. CSV Hesap Ekstresi İçe Aktarma
Aktif PSD2 bağlantısı olmayan bankalar için EÜRwerk önceden tanımlı ve özelleştirilebilir CSV profillerini destekler; örneğin:
- **Sparkasse** (CAMT-CSV / MT940-CSV)
- **Deutsche Bank**, **Commerzbank**, **N26** ve diğer Alman bankaları
- **PayPal** (doğrudan API bağlantısı ve CSV dışa aktarımı)

### 3. Mükerrer & Eksik Kayıtları Kontrol Etme
**Bankacılık → Mükerrerler** (`/banking/duplicates`) ve **Bankacılık → Eksikler** (`/banking/incomplete`) altında, UStVA veya EÜR oluşturmadan önce çift içe aktarılmış satırları veya henüz eşleştirilmemiş hareketleri tespit edip temizleyebilirsiniz.

## Nakit Giriş/Çıkış İlkesi Açısından Önemi ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

Gelir-gider fazlası hesabında (EÜR) esas olan fatura tarihi değil, banka hesabındaki **valör / ödeme tarihidir**. Banka hareketi ile fatura/belge arasındaki doğrudan eşleştirme sayesinde EÜRwerk vergi açısından doğru ödeme tarihini otomatik olarak ayarlar.
