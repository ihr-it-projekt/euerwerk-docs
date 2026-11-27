# Açılış Bilançoları, Yıl Sonu Kapanışı & Dönem Kilidi

Bir mali yılın başında ve sonunda **açılış bilançosu değerleri (EB değerleri)** ve düzenli bir **yıl sonu kapanışı**, bilanço hesaplarının kesintisiz devredilmesini ve kapanmış dönemlerin yanlışlıkla değiştirilmeye karşı korunmasını sağlar.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__242.html" target="_blank" rel="noopener">§ 242 HGB</a> (Açılış bilançosu &amp; yıl sonu kapanışı düzenleme yükümlülüğü) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__252.html" target="_blank" rel="noopener">§ 252 Abs. 1 Nr. 1 HGB</a> (Bilanço özdeşliği: Kapanış bilançosu = izleyen yılın açılış bilançosu)
</div>

## 1. Açılış Bilançosu Değerlerini Girme (`/accounting/opening-balances`)

EÜRwerk'e yeni başlıyorsanız veya başka bir yazılımdan geçiş yapıyorsanız, bilanço hesaplarınızın açılış bakiyelerini (ör. banka hesapları, kasa, alacaklar, borçlar, duran varlıklar, öz sermaye) **Devir Bakiyesi Hesabı** (`9000` – SKR03/SKR04) karşılığında buradan girersiniz.

## 2. Yıl Sonu Kapanışı & Bakiye Devri (`/accounting/year-end`)

EÜRwerk'teki rehberli yıl sonu kapanışı sihirbazı adım adım şunları kontrol eder:
1. **Eksiksizlik**: Açık belge taslakları, eşleştirilmemiş banka hareketleri ve henüz muhasebeleştirilmemiş [AfA (amortisman) tutarları](/tr/belege/anlagevermoegen-afa).
2. **Sonuç tespiti**: Gelir-gider hesaplarının (GuV / EÜR) kapatılması ve dönem net kârının veya zararının hesaplanması.
3. **Bakiye devri ([§ 252 Abs. 1 Nr. 1 HGB](https://www.gesetze-im-internet.de/hgb/__252.html) uyarınca bilanço özdeşliği)**: Bilanço hesaplarının kapanış bakiyeleri otomatik olarak yeni mali yıla açılış bilançosu değerleri olarak devredilir.
4. **Dönem kilidi**: Kapanmış mali yıl kilitlenir; böylece geriye dönük kayıtların daha önce gönderilmiş UStVA'nızı veya EÜR/bilançonuzu yanlışlıkla bozması önlenir.
