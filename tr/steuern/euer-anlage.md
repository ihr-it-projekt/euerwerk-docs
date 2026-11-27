# Gelir-Gider Fazlası Hesabı (Anlage EÜR & AVEÜR)

**Gelir-Gider Fazlası Hesabı (EÜR)**, vergiye tabi kârı işletme gelirlerinin işletme giderlerinden fazlalığı olarak hesaplar. EÜRwerk tüm değerleri doğrudan resmî **Anlage EÜR** (`/tax/euer`) ve **Anlage AVEÜR** (`/tax/aveuer`) yapısına göre hazırlar.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 EStG</a> (EÜR ile kâr tespiti) ·
  <a href="https://www.gesetze-im-internet.de/estg/__11.html" target="_blank" rel="noopener">§ 11 EStG</a> (Nakit giriş ve çıkış ilkesi) ·
  <a href="https://www.gesetze-im-internet.de/estdv_1955/__60.html" target="_blank" rel="noopener">§ 60 Abs. 4 EStDV</a> (Elektronik gönderim yükümlülüğü)
</div>

## Nakit Giriş ve Çıkış İlkesi ([§ 11 EStG](https://www.gesetze-im-internet.de/estg/__11.html))

- **İşletme gelirleri**, fiilen **tahsil edildikleri** takvim yılında kaydedilir (banka hesabına veya kasaya para girişi).
- **İşletme giderleri**, fiilen **ödendikleri** takvim yılında düşülür (ödeme çıkışı).
- **İstisna – 10 Gün Kuralı ([§ 11 Abs. 1 Satz 2 & Abs. 2 Satz 2 EStG](https://www.gesetze-im-internet.de/estg/__11.html))**: Yıl dönümünden kısa bir süre (en fazla 10 gün) önce veya sonra vadesi gelen ve ödenen düzenli yinelenen ödemeler (ör. kira, KDV ön ödemeleri, sigortalar) ekonomik olarak ait oldukları yıla dâhil edilir.
- **İstisna – Duran varlıklar**: GWG sınırının üzerindeki amortismana tabi duran varlıkların edinme maliyetleri [AfA](/tr/belege/anlagevermoegen-afa) yoluyla yıllara yayılır.

## Elektronik Gönderim Yükümlülüğü ([§ 60 Abs. 4 EStDV](https://www.gesetze-im-internet.de/estdv_1955/__60.html))

Anlage EÜR kural olarak ELSTER üzerinden **resmî olarak belirlenmiş veri setine uygun biçimde elektronik olarak** vergi dairesine iletilmek zorundadır.

## EÜRwerk'teki Yapı

1. **Dönem seçimi**: **Vergiler → Anlage EÜR** altında ilgili vergilendirme yılını seçin.
2. **Satır kontrolü**: Her resmî EÜR satır kodu tek tıkla dayanak oluşturan tekil kayıtlara (faturalar, belgeler, amortismanlar) kadar kırılımlı incelenebilir.
3. **Anlage AVEÜR**: İlgili duran varlık listesi `/tax/aveuer` altında [Duran Varlıklar](/tr/belege/anlagevermoegen-afa) modülünden otomatik olarak oluşturulur.
4. **Dışa aktarım / Gönderim**: Mali müşaviriniz için yapılandırılmış rapor olarak dışa aktarma veya ELSTER için doğrudan hazırlık.
