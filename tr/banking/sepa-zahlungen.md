# Ödeme Önerileri, SEPA Havaleleri & Otomatik Ödeme Talimatları

**Ödemeler** (`/payments`) bölümü üzerinden vadesi gelen tedarikçi faturalarını yönetir, **SEPA ödeme dosyaları** oluşturur ve tüm ödeme talimatlarını kesintisiz bir geçmişte takip edersiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32012R0260" target="_blank" rel="noopener">SEPA Yönetmeliği (AB) No. 260/2012</a> ·
  <a href="https://www.gesetze-im-internet.de/bgb/__675f.html" target="_blank" rel="noopener">§§ 675f ff. BGB</a> (Ödeme hizmetleri çerçeve sözleşmesi &amp; yetkilendirme)
</div>

## 1. Ödeme Önerileri (`/payments/proposals`)

EÜRwerk, tedarikçi IBAN'ı kayıtlı tüm açık ve ödenmemiş gelen belgeleri toplar; **vade** ve **skonto süresine** göre sıralar. Böylece ödemelerinizi zamanında yapar, skontolardan en iyi şekilde yararlanır ve ihtar masraflarından kaçınırsınız.

## 2. SEPA Havaleleri (`pain.001`)

Tekil veya toplu havaleler için (`/payments/new`):
- **SEPA-XML Dışa Aktarımı (`pain.001.001.09`)**: Standartlaştırılmış toplu havale XML dosyasını indirin ve doğrudan çevrimiçi bankacılık sisteminize yükleyin.
- **Doğrudan Ödeme Başlatma (PSD2 / finAPI – şu anda henüz aktif değil)**: **finAPI** üzerinden doğrudan havale başlatma özelliği şu anda henüz etkinleştirilmemiştir. Bu zamana kadar lütfen internet bankacılığınız için yukarıdaki **SEPA XML dışa aktarımını (`pain.001`)** kullanın.

## 3. SEPA Otomatik Ödeme Talimatları (`pain.008`)

Alacaklarınızı **SEPA Temel Otomatik Ödeme** (Basislastschrift) veya **SEPA Ticari Otomatik Ödeme** (Firmenlastschrift) ile tahsil ediyorsanız:
- **Ödemeler → Ayarlar** (`/payments/settings`) altında **Alacaklı Kimlik Numaranızı (Gläubiger-ID)** (Deutsche Bundesbank tarafından verilir) kaydedin.
- **SEPA otomatik ödeme yetkilerini (mandat)** (mandat referansı ve imza tarihi) doğrudan müşteri kişisi üzerinde yönetin.
- Yasal ön bildirim süresi (*Pre-Notification*) dâhil `pain.008` formatında SEPA otomatik ödeme dosyaları oluşturun.

## 4. Ödeme Geçmişi (`/payments/history`)

Oluşturulan tüm ödeme talimatları, XML dışa aktarımları ve PSD2 ödeme başlatmaları durumlarıyla (`Taslak`, `Gönderildi`, `Gerçekleştirildi`, `Reddedildi`) kayıt altına alınır ve sonraki hesap sorgusunda banka hareketiyle otomatik eşleştirilir.
