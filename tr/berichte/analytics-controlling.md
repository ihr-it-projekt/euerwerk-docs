# Controlling & Analitik (16 Gösterge Modülü)

**Raporlar → Analitik** (`/reports/analytics`) üzerinden EÜRwerk, doğrudan gerçek zamanlı muhasebe verilerinizden beslenen, küçük işletmelere ve serbest meslek sahiplerine özel kapsamlı bir Controlling kokpiti sunar.

<div class="legal-box">
  <strong>Yasal Dayanaklar (Vergi &amp; Eşik Değer Hesaplayıcıları):</strong>
  <a href="https://www.gesetze-im-internet.de/gewstg/__11.html" target="_blank" rel="noopener">§ 11 Abs. 1 Nr. 1 GewStG</a> (Ticari kazanç vergisi muafiyet tutarı 24.500 €) ·
  <a href="https://www.gesetze-im-internet.de/estg/__35.html" target="_blank" rel="noopener">§ 35 EStG</a> (Ticari kazanç vergisinin gelir vergisinden mahsubu) ·
  <a href="https://www.gesetze-im-internet.de/estg/__6.html" target="_blank" rel="noopener">§ 6 Abs. 2 EStG</a> (GWG sınırı 800 € net)
</div>

## Likidite & Finansal Planlama

- **Nakit Akışı Tahmini (Cashflow-Prognose)** (`/reports/analytics/cashflow-forecast`): Açık faturalar, yinelenen belgeler ve vergi tarihlerinden doğacak gelecekteki nakit giriş ve çıkışlarına ilişkin öngörü.
- **Runway Analizi** (`/reports/analytics/runway`): Mevcut likiditeniz ve aylık sabit giderleriniz (*Burn Rate*) temelinde işletmenizin yeni gelir olmadan kaç ay finanse edilebileceğini hesaplar.
- **Başabaş Analizi (Break-Even)** (`/reports/analytics/break-even`): Aylık başabaş noktasını (sabit giderler vs. katkı payı) gösterir.
- **KDV Karşılığı (USt-Deckung)** (`/reports/analytics/vat-coverage`): Mevcut banka bakiyelerinizin, halihazırda tahsil edilmiş ve vergi dairesine ödenecek KDV'yi eksiksiz karşılayıp karşılamadığını kontrol eder.

## Vergiler & Karşılıklar

- **Vergi Karşılığı Tahmincisi** (`/reports/analytics/tax-provision`): Vergi ek ödemelerinin sürpriz olmaması için güncel EÜR kârınıza göre tahmini gelir vergisi ve dayanışma vergisi karşılığını sürekli hesaplar.
- **Ticari Kazanç Vergisi (Gewerbesteuer) Tahmincisi** (`/reports/analytics/trade-tax`): Ticari işletmelerde **24.500 €** yasal muafiyet tutarını ([§ 11 Abs. 1 Nr. 1 GewStG](https://www.gesetze-im-internet.de/gewstg/__11.html)), belediye vergi katsayısını (Hebesatz) ve ölçüm tutarının 4 katına kadar gelir vergisinden mahsubu ([§ 35 EStG](https://www.gesetze-im-internet.de/estg/__35.html)) otomatik dikkate alır.
- **GWG Monitörü** (`/reports/analytics/gwg-monitor`): **800 € net sınırı** ([§ 6 Abs. 2 EStG](https://www.gesetze-im-internet.de/estg/__6.html)) civarındaki planlanan ve kaydedilen alımları izler.
- **AfA Tahmini** (`/reports/analytics/depreciation-forecast`): Gelecek mali yıllar için planlı amortismanlarınızı öngörür.

## Müşteriler, Ürünler & Verimlilik

- **Müşteri Kârlılığı** (`/reports/analytics/customer-profitability`) & **Yoğunlaşma Riski** (`/reports/analytics/concentration-risk`): En yüksek ciro getiren müşterileri belirler ve tekil müşterilere aşırı bağımlılık konusunda uyarır.
- **Ödeme Davranışı** (`/reports/analytics/payment-behavior`): Müşteri bazında ortalama tahsilat süresi (*Days Sales Outstanding*).
- **Satış Hunisi (Sales-Funnel)** (`/reports/analytics/sales-funnel`): Tekliflerden siparişlere ve ödenmiş faturalara dönüşüm oranı.
- **Ürün Marjları** (`/reports/analytics/product-margins`) & **Tedarikçi Harcamaları** (`/reports/analytics/vendor-expenses`): Katkı payları ve en büyük gider kalemlerinin analizi.
- **Zaman Kullanım Oranı** (`/reports/analytics/time-utilization`) & **Devam Eden İşler / WIP** (`/reports/analytics/work-in-progress`): Faturalanabilir saatlerin dahili saatlere oranı ve henüz faturalanmamış hizmetlerin değeri.
