# Duran Varlıklar, AfA & GWG

İşletmenize bir yıldan uzun süre hizmet eden iktisadi kıymetler (ör. dizüstü bilgisayarlar, ofis mobilyaları, makineler, araçlar) her zaman edinildikleri yılda tek seferde tam gider olarak düşülmez; bunun yerine işletmeye özgü faydalı ömürleri boyunca amortismana tabi tutulur (**Yıpranma Payı / Amortisman – AfA**).

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__7.html" target="_blank" rel="noopener">§ 7 EStG</a> (Amortisman / Absetzung für Abnutzung) ·
  <a href="https://www.gesetze-im-internet.de/estg/__6.html" target="_blank" rel="noopener">§ 6 Abs. 2 &amp; 2a EStG</a> (GWG &amp; Toplu Kalem / Sammelposten) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 Satz 5 EStG</a> (Duran varlık listesi)
</div>

## Değer Sınırlarına Genel Bakış (Net Edinme Maliyeti)

| Kategori | Değer Sınırı (Net) | EÜRwerk'te İşlem | Yasal Dayanak |
| :--- | :--- | :--- | :--- |
| **Doğrudan Gider (Sofortaufwand)** | 250,00 €'ya kadar | Duran varlık listesine alınmadan anında işletme gideri | [§ 6 Abs. 2 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Düşük Değerli İktisadi Kıymetler (GWG)** | 250,01 € – **800,00 €** | Edinme yılında tek seferde tam amortisman (GWG listesinde kayıt) | [§ 6 Abs. 2 EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Toplu Kalem (Pool-AfA, Seçimlik Hak)** | 250,01 € – **1.000,00 €** | **5 yıl** boyunca her yıl %20 oranında tek tip amortisman | [§ 6 Abs. 2a EStG](https://www.gesetze-im-internet.de/estg/__6.html) |
| **Normal Duran Varlık (Doğrusal AfA)** | 800,00 € (veya 1.000,00 €) üzeri | Resmî AfA faydalı ömrü boyunca aylık doğrusal amortisman (*pro rata temporis*) | [§ 7 Abs. 1 EStG](https://www.gesetze-im-internet.de/estg/__7.html) |

::: tip Dijital AfA (Bilgisayar & Yazılım)
Belirli dijital iktisadi kıymetler (bilgisayar donanımı ile işletim/uygulama yazılımları) için mali idare, BMF genelgesi ile **1 yıllık** kısaltılmış faydalı ömür uygulanmasına izin vermektedir.
:::

## EÜRwerk'te Yönetim (`/vouchers/assets`)

- **Duran varlık oluşturma**: Doğrudan kaydedilmiş bir gider belgesinden veya **Belgeler → Duran Varlıklar** altından manuel olarak.
- **Otomatik amortisman planı**: EÜRwerk, [§ 7 Abs. 1 Satz 4 EStG](https://www.gesetze-im-internet.de/estg/__7.html) uyarınca edinme ayından itibaren yıllık AfA tutarlarını kıst (zaman oranlı) olarak hesaplar.
- **Anlage AVEÜR**: Kaydedilen tüm iktisadi kıymetler otomatik olarak resmî **EÜR Duran Varlık Listesi** (`/tax/aveuer`) içine aktarılır.
- **GWG Monitörü & AfA Tahmini**: Controlling bölümünde (`/reports/analytics/gwg-monitor` ve `/reports/analytics/depreciation-forecast`) eşik değerleri ve gelecek amortismanları takip edebilirsiniz.
