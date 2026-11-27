# Ürünler, Hizmetler, Birimler & Stok Takibi

**Ürünler / Hizmetler** (`/parts` veya `/products`) bölümünde hızlı ve hatasız teklif hazırlama ve faturalama için yinelenen hizmetleri, saatlik ücretleri ve ticari malları yönetirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__12.html" target="_blank" rel="noopener">§ 12 UStG</a> (Vergi oranları: %19 genel oran &amp; %7 indirimli oran) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__240.html" target="_blank" rel="noopener">§ 240 HGB</a> (Defter tutma yükümlülüğünde envanter / stok sayımı)
</div>

## Ürün Ana Verileri

Her ürün veya hizmet için şu bilgileri kaydedersiniz:
- **Ürün Numarası (SKU)**, ad ve ayrıntılı hizmet açıklaması
- **Birim** (ör. adet, saat, gün, götürü, kg, m²)
- **Alış Fiyatı (EK)** ve **Satış Fiyatı (VK)** (net veya brüt) – otomatik **Ürün Marjı Analizi** (`/reports/analytics/product-margins`) için temel oluşturur
- [§ 12 UStG](https://www.gesetze-im-internet.de/ustg_1980/__12.html) uyarınca **KDV oranı** (`%19`, `%7` veya `%0` vergiden muaf)
- **Stok takibi (isteğe bağlı)**: Faturalar veya irsaliyeler düzenlendiğinde mal giriş ve çıkışlarını otomatik güncellemek için fiziksel ürünler adına depo yönetimini etkinleştirin.

## Toplu İçe Aktarma (`/parts/import`)

Büyük ürün kataloglarını CSV içe aktarma ile yükleyebilir; ürün numaralarını, fiyatları, birimleri ve vergi oranlarını tek adımda eşleştirebilirsiniz.
