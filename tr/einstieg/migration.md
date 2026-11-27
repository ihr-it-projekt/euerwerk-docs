# Veri İçe Aktarma & Geçiş (Migration)

Başka bir muhasebe yazılımından veya elektronik tablolardan **EÜRwerk**'e geçiyorsanız, yerleşik içe aktarma ve geçiş sihirbazları ana verilerinizi ve geçmiş belgelerinizi düzenli biçimde aktarmanıza yardımcı olur.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 5 AO</a> (Veri taşıyıcılarda saklama &amp; sistem değişikliği) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 Abs. 6 AO</a> (Sistem değişikliği sonrası veri erişimi)
</div>

## Sistem Değişikliğinde Nelere Dikkat Edilmelidir?

GoBD (Bölüm 9 "Veri Erişimi") uyarınca, yazılım değişikliğinden sonra bile eski sistemdeki vergiyle ilgili tüm verilerin yasal saklama süresinin sonuna kadar (8 veya 10 yıl) **makine tarafından değerlendirilebilir** durumda kalması gerekir.

- **Önerilen geçiş zamanı**: İdeal olarak **yeni bir mali yılın başında (01.01.)**. Yıl içinde geçiş mümkündür ancak mevcut bakiyelerin veya açılış bilançosu değerlerinin eksiksiz devredilmesini gerektirir.
- **Eski verileri yedekleyin**: Eski sisteminizi kapatmadan önce tüm orijinal belgeleri içeren eksiksiz bir **DATEV / GDPdU arşivi** mutlaka dışa aktarın.

## EÜRwerk'te İçe Aktarma Seçenekleri

| Alan | EÜRwerk Yolu | Desteklenen İçerikler |
| :--- | :--- | :--- |
| **Geçiş Sihirbazı** | `/settings/migration` | Kiracı verileri, belgeler, faturalar ve kişilerin rehberli aktarımı |
| **Kişi İçe Aktarma** | `/contacts/import` | Müşterilerin (Debitoren) ve tedarikçilerin (Kreditoren) sütun eşleştirmeli CSV içe aktarımı |
| **Ürün İçe Aktarma** | `/parts/import` | Ürünler, hizmetler, birimler, vergi oranları ve fiyatların CSV içe aktarımı |
| **Banka & PayPal İçe Aktarma** | `/banking` | CSV hesap ekstreleri (Sparkasse, Deutsche Bank, Commerzbank, N26) ve PayPal dışa aktarımları |

::: tip Devam Eden Geçişi Takip Edin
Kapsamlı bir veri geçişi sırasında EÜRwerk, ilerlemeyi takip edebilmeniz ve mükerrer içe aktarma başlatmamanız için ekranın üst kısmında bir durum çubuğu gösterir.
:::
