# İlk Adımlar & Kurulum

Kayıt olup e-posta adresinizi doğruladıktan sonra **EÜRwerk** içinde kiracınızı (Mandant) birkaç dakika içinde kurabilirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__19.html" target="_blank" rel="noopener">§ 19 UStG</a> (Küçük işletme düzenlemesi / Kleinunternehmerregelung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Tahsilat esaslı vergilendirme / Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__138.html" target="_blank" rel="noopener">§ 138 AO</a> (Ticari faaliyet bildirimi)
</div>

## 1. Şirket Ana Verilerini Girin

**Ayarlar → Şirket** (`/settings/company`) bölümünü açın ve zorunlu bilgilerinizi girin:

- **Şirket adı / Ad ve soyad** ile hukuki statü
- **Eksiksiz adres** ([§ 14 Abs. 4 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) uyarınca tüm faturalarda gönderici olarak görünür)
- **Vergi numarası (Steuernummer)** ve/veya **KDV Kimlik Numarası (USt-IdNr.)** ([§ 27a UStG](https://www.gesetze-im-internet.de/ustg_1980/__27a.html) uyarınca)
- **Banka bilgileri (IBAN / BIC)** – faturalardaki ödeme açıklaması ve SEPA QR kodları için

## 2. Vergilendirme Türü & Hesap Planı Seçin

**Ayarlar → Muhasebe** (`/settings/accounting`) altında temel vergi ayarlarınızı belirleyin:

### Küçük İşletme Düzenlemesi vs. Normal Vergilendirme
- **Küçük İşletme ([§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html))**: Önceki yıl toplam cironuz 25.000 €'yu aşmadıysa ve cari takvim yılında 100.000 €'yu aşmayacaksa (2024 Yıllık Vergi Yasası uyarınca 2025'ten itibaren geçerli tutarlar) bu seçeneği etkinleştirin. EÜRwerk bu durumda KDV göstermez ve faturalara yasal açıklamayı otomatik olarak ekler.
- **Normal Vergilendirme (Regelbesteuerung)**: **Tahsilat esaslı vergilendirme (Ist-Versteuerung)** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html) – KDV yalnızca ödeme tahsil edildiğinde doğar) veya **Tahakkuk esaslı vergilendirme (Soll-Versteuerung)** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html) – KDV hizmet ifası/fatura kesimi ile doğar) arasında seçim yapın.

### Hesap Planı (SKR03 / SKR04)
Mali müşavirinize uygun standart hesap planını seçin:
- **SKR03**: Süreç sınıflandırma ilkesi (EÜR ve serbest meslek sahipleri arasında yaygın).
- **SKR04**: Kapanış sınıflandırma ilkesi ([§ 266 HGB](https://www.gesetze-im-internet.de/hgb/__266.html) uyarınca bilanço/GuV yapısına göre düzenlenmiştir).

## 3. Numara Aralıkları & Antetli Kâğıt Ayarlayın

**Ayarlar → Belgeler** (`/settings/documents`) ve **Ayarlar → Antetli Kâğıt** (`/settings/letterhead`) altında şunları tanımlayın:
- Faturalar, teklifler, siparişler, alacak dekontları ve müşteriler için ardışık numara aralıkları (ör. `RE-{YYYY}-{0001}`).
- Yazdırma ve e-fatura PDF'leri için arka plan olarak PDF antetli kâğıdınız.

::: warning İlk Kurulum İçin Önemli Not
Vergilendirme türünü veya hesap planını, kesinleştirilmiş muhasebe kayıtları oluştuktan sonra mali yıl ortasında değiştirmeyin; değişikliği yıl dönümünde veya mali müşavirinize danışarak yapın.
:::
