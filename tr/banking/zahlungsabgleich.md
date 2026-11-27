# Ödeme Eşleştirme, Kısmi Ödemeler, Skonto & Virmanlar

**Ödeme eşleştirme** sayesinde içe aktarılan banka veya PayPal işlemlerini doğrudan açık giden faturalarınız ve gelen belgelerinizle bağlarsınız.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Nakit giriş ve çıkış ilkesi) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 Abs. 1 UStG</a> (Skonto / ödeme kesintisinde vergi düzeltmesi)
</div>

## Otomatik Eşleştirme Önerileri

EÜRwerk her yeni banka işlemini şu ölçütlere göre analiz eder:
- Açıklama alanındaki **fatura veya belge numarası**
- **Tutar** (birebir eşleşme veya %2 / %3 gibi yaygın skonto oranları)
- Müşteri veya tedarikçinin **adı / IBAN'ı**

Uygun eşleşmeler onaylamanız için doğrudan önerilir. Onaylandıktan sonra belge durumu, bankanın kesin valör tarihiyle birlikte otomatik olarak **Ödendi** (`PAID`) durumuna geçer.

## Özel Durumları Doğru Muhasebeleştirme

| Durum | EÜRwerk'te İşlem | Vergisel Etki |
| :--- | :--- | :--- |
| **Kısmi Ödeme** | İşlemi kısmi ödeme olarak eşleştirin; kalan açık tutar *Açık Kalemler* altında görünmeye devam eder | EÜR / tahsilat esaslı vergilendirmede yalnızca fiilen tahsil edilen kısmi tutar vergiye yansır |
| **Skonto / Ödeme Kesintisi** | Eşleştirme sırasında farkı **Skonto** olarak işaretleyin | Bedeli azaltır ve [§ 17 UStG](https://www.gesetze-im-internet.de/ustg_1980/__17.html) uyarınca hesaplanan veya indirilecek KDV'yi otomatik düzeltir |
| **Toplu Ödeme** | Tek bir banka işlemini aynı anda birden fazla fatura veya belgeye bölüştürün | Eşleştirilen her belge tek tek ödenmiş olarak işaretlenir |
| **Para Transferi / Virman (Geldtransit)** | Kendi iki hesabınız arasındaki aktarımı (ör. vadesiz hesap ↔ PayPal veya banka ↔ kasa) **Virman** olarak işaretleyin | Sonuç hesaplarına etkisizdir – mükerrer gelir veya gider oluşmaz! |
| **Şahsi Çekim / Şahsi Yatırım** | Karma kullanılan bir hesaptaki özel hareketleri buna göre işaretleyin | Kâr (EÜR) veya KDV üzerinde etkisi yoktur |
