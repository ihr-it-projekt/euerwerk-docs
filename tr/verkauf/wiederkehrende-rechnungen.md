# Yinelenen Faturalar (Abonelik & Sürekli Faturalar)

Bakım sözleşmeleri, aylık danışmanlık (retainer), üyelikler veya kiralar gibi düzenli hizmetler için EÜRwerk'te zaman planınıza göre otomatik olarak üretilen **yinelenen faturalar** (`/invoices/templates` altındaki şablonlar) oluşturabilirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 4 UStG</a> (Zorunlu bilgiler &amp; hizmet dönemi) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13.html" target="_blank" rel="noopener">§ 13 Abs. 1 Nr. 1 UStG</a> (Kısmi hizmetlerde verginin doğuşu)
</div>

## Yinelenen Fatura Kurulumu

1. **Müşteri ve kalemleri belirleyin**: Alıcıyı, hizmet açıklamasını, tutarları ve vergi oranını tek seferlik tanımlayın.
2. **Aralığı yapılandırın**: Faturalama periyodunu (haftalık, aylık, üç aylık, altı aylık veya yıllık) ile başlangıç ve isteğe bağlı bitiş tarihini seçin.
3. **Dinamik yer tutucular**: Oluşturulan her faturanın [§ 14 Abs. 4 Nr. 6 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) uyarınca zorunlu bilgiyi açıkça karşılaması için ilgili hizmet dönemine (ör. ay/yıl) yönelik yer tutucular kullanın.
4. **Taslak veya otomatik kesinleştirme**: Vadesi gelen her faturanın önce kontrol amaçlı **taslak** olarak mı oluşturulacağına yoksa doğrudan kesinleştirilip gönderileceğine karar verin.

## Sürekli Hizmetlerde Vergisel Özellik

Sürekli hizmetlerde (ör. aylık yazılım desteği) hizmet, ilgili faturalama döneminin sona ermesiyle ifa edilmiş sayılır ([§ 13 Abs. 1 Nr. 1a UStG](https://www.gesetze-im-internet.de/ustg_1980/__13.html)). Her bir tekil faturada hizmet döneminin eksiksiz belirtilmesi sayesinde EÜRwerk, [UStVA](/tr/steuern/ustva-elster) beyannamenizde doğru dönem eşleştirmesini güvence altına alır.
