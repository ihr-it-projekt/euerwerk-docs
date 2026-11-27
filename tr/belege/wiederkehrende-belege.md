# Yinelenen Belgeler & 10 Gün Kuralı

Ofis kirası, leasing taksitleri, internet/mobil hat sözleşmeleri, sigortalar veya yazılım abonelikleri gibi düzenli işletme giderlerini **Belgeler → Yinelenen** (`/vouchers/recurring`) altında tek seferlik şablon olarak tanımlayabilirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 4 EStG</a> (İşletme giderleri) ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 Abs. 2 EStG</a> (Ödeme çıkış ilkesi &amp; 10 gün kuralı)
</div>

## EÜRwerk'te Çalışma Mantığı

- **Şablon oluşturma**: Tedarikçi, tutar, vergi oranı, muhasebe kategorisi (SKR03/SKR04), maliyet merkezi ve periyodu (aylık, üç aylık, yıllık) tanımlayın.
- **Otomatik belge taslakları**: İlgili vade tarihinde EÜRwerk bir belge taslağı oluşturur. Siz yalnızca güncel aylık faturayı (PDF / e-fatura) ekleyip belgeyi kesinleştirirsiniz.
- **Doğrudan eşleştirme**: [Bankacılık](/tr/banking/zahlungsabgleich) bölümünde EÜRwerk yinelenen banka çıkışını tanır ve eşleştirme için uygun belgeyi otomatik olarak önerir.

## Yıl Dönümünde 10 Gün Kuralı ([§ 11 Abs. 2 Satz 2 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

::: warning Ödeme Çıkış İlkesine Önemli İstisna
**31.12. tarihinden önceki veya sonraki 10 gün içinde** (yani **22.12. ile 10.01.** arasında) **vadesi gelen** ve **ödenen** **düzenli yinelenen giderlerde** (ör. kira, telefon, KDV ön ödemeleri), vergisel dönem eşleştirmesi salt ödeme tarihine göre değil, giderin **ekonomik olarak ait olduğu** takvim yılına göre yapılır.

*Örnek*: Ocak ayı kirası 29.12. tarihinde hesaptan çekilir → ancak **yeni yılda** işletme gideri olarak düşülebilir. Aralık ayı UStVA tutarı 09.01. tarihinde tahsil edilir → hâlâ **eski yıla** dâhil edilir.
:::
