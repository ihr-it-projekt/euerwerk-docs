# Belge Kaydı, OCR & Mükerrer Kontrolü

**Belgeler** (`/vouchers`) altında tüm gelen faturaları, makbuzları ve diğer gelir veya gider belgelerini kaydedersiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Belge zorunluluğu &amp; düzen kuralları) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__15.html" target="_blank" rel="noopener">§ 15 UStG</a> (İndirilecek KDV / Vorsteuerabzug) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 4 EStG</a> (İşletme giderleri)
</div>

## İndirilecek KDV İçin Ön Koşullar ([§ 15 Abs. 1 Nr. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__15.html))

Gelen bir faturada gösterilen KDV'yi **indirilecek KDV (Vorsteuer)** olarak düşebilmek için aşağıdaki koşulların sağlanması gerekir:
1. Hizmet, başka bir işletme tarafından sizin işletmeniz için ifa edilmiş olmalıdır.
2. Elinizde [§ 14 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) kapsamındaki tüm zorunlu bilgileri (veya 250 € brüt tutara kadar [§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html) bilgilerini) içeren usulüne uygun bir fatura bulunmalıdır.
3. [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) uyarınca küçük işletme (Kleinunternehmer) olarak KDV'den muaf **olmamanız** gerekir.

## Otomatik Tanıma (E-Fatura & OCR)

Bir belge (PDF, PNG, JPG veya XML) yüklediğinizde EÜRwerk en uygun okuma yöntemini otomatik olarak seçer:
- **ZUGFeRD / XRechnung**: Yapılandırılmış XML verileri doğrudan ve kayıpsız olarak aktarılır.
- **PDF & Görsel Dosyalar**: Yerleşik metin tanıma (OCR) fatura tarihini, tedarikçiyi, fatura numarasını, net/brüt tutarı ve vergi oranını okuyarak formu önceden doldurur.
- **Toplu Yükleme**: Birden fazla belge aynı anda yüklenebilir ve bölünmüş belge görüntüleyicide sırayla kontrol edilebilir.

## Otomatik Mükerrer Belge Kontrolü (SHA-256)

Yüklenen her dosya için EÜRwerk kriptografik bir **SHA-256 sağlama toplamı** hesaplar. Aynı belge yanlışlıkla ikinci kez yüklenirse EÜRwerk anında uyarı verir ve mükerrer işletme gideri veya mükerrer KDV indirimi oluşmasını engeller.

## Belgeyi Kesinleştirme

Tutar, muhasebe kategorisi (SKR03/SKR04), vergi oranı ([§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html) uyarınca Reverse Charge dâhil) ve maliyet merkezi kontrol edildikten sonra belge kesinleştirilir ve nesne depolama alanında değiştirilemez biçimde arşivlenir.
