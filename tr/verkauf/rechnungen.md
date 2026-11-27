# Faturalar & Yasal Zorunlu Bilgiler

**Faturalar** (`/invoices`) bölümü üzerinden giden faturalarınızı GoBD'ye uygun biçimde oluşturur, kontrol eder, gönderir ve arşivlersiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 UStG</a> (Fatura düzenleme) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14a.html" target="_blank" rel="noopener">§ 14a UStG</a> (Özel durumlar / Reverse Charge / AB içi teslimat) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__33.html" target="_blank" rel="noopener">§ 33 UStDV</a> (Küçük tutarlı faturalar) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 UStG</a> (Matrah değişikliği)
</div>

## Standart Bir Faturanın Zorunlu Bilgileri ([§ 14 Abs. 4 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html))

EÜRwerk yasal olarak zorunlu tüm fatura bileşenlerini otomatik olarak kontrol eder ve doldurur:

1. Hizmeti sunan işletmenin ve hizmet alıcısının **tam adı ve adresi**
2. Hizmeti sunan işletmenin **vergi numarası (Steuernummer)** veya **KDV Kimlik Numarası (USt-IdNr.)**
3. **Düzenlenme tarihi** (fatura tarihi)
4. **Ardışık, benzersiz fatura numarası** (numara aralığınız üzerinden atanır)
5. Teslim edilen malların **miktarı ve türü** veya sunulan hizmetin kapsamı ve türü
6. **Teslimat veya hizmet ifa zamanı** (hizmet tarihi / hizmet dönemi)
7. **Vergi oranlarına göre ayrıştırılmış bedel** (net, vergi oranı, vergi tutarı, brüt) ile kararlaştırılan indirimler/skontolar
8. **Vergi muafiyeti açıklaması** (ör. [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) uyarınca küçük işletme, AB içi teslimat veya [§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html) uyarınca Reverse Charge)

## 250 € Brüt Tutara Kadar Küçük Tutarlı Faturalar ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html))

Toplam tutarı **250 €'yu (KDV dâhil)** aşmayan faturalarda basitleştirilmiş bilgiler yeterlidir: hizmeti sunanın adı ve adresi, düzenlenme tarihi, hizmetin miktarı ve türü ile uygulanacak vergi oranıyla birlikte brüt tutar (veya vergi muafiyeti açıklaması).

## EÜRwerk'te İş Akışı

1. **Taslak oluşturma** (`/invoices/new`): Müşteri seçin; kalemleri, vergi oranlarını (%19, %7, %0 vergiden muaf / Reverse Charge), ödeme vadesini ve varsa skontoyu girin.
2. **Önizlemeyi kontrol etme**: Canlı önizleme, antetli kâğıt ve EPC-QR kodu (GiroCode) dâhil nihai baskı düzenini gösterir.
3. **Kesinleştirme (*Enshrine*)**: Kesinleştirme ile nihai fatura numarası atanır, PDF veya e-fatura değiştirilemez biçimde nesne depolama alanına (S3) kaydedilir ve belge düzenlemeye karşı kilitlenir.
4. **Gönderme**: Doğrudan e-posta ile (isteğe bağlı gömülü ZUGFeRD-XML veya XRechnung ile) veya PDF indirerek.
5. **Ödeme kaydı**: Manuel olarak veya bankacılık ödeme eşleştirme üzerinden otomatik olarak.

## Fatura Düzeltme (İptal Faturası / Stornorechnung)

Kesinleştirilmiş bir faturanın düzeltilmesi gerektiğinde (ör. hatalı tutar veya adres), EÜRwerk'te doğrudan ilgili faturadan bir **iptal faturası (Stornorechnung)** oluşturursunuz. Bu işlem orijinal faturayı muhasebe açısından tamamen hükümsüz kılar ([§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html)) ve eksiksiz GoBD izlenebilirliğini korur. Ardından yeni ve düzeltilmiş bir fatura oluşturursunuz.
