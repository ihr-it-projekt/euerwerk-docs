# GoBD & Kesinleştirme (Enshrine)

**Elektronik Ortamda Defter, Kayıt ve Belgelerin Usulüne Uygun Tutulması, Saklanması ve Veri Erişimine İlişkin İlkeler (GoBD)**, Almanya'daki her dijital muhasebenin hukuki temelini oluşturur. EÜRwerk bu gereklilikleri teknik olarak tavizsiz biçimde uygular.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__145.html" target="_blank" rel="noopener">§ 145 AO</a> (Genel gereklilikler) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 AO</a> (Düzen kuralları) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 AO</a> (Saklama &amp; veri erişimi) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a>
</div>

## GoBD'nin Altı Temel İlkesi

1. **İzlenebilirlik ve Denetlenebilirlik**: Belgesiz kayıt olmaz; her ticari işlem kaynak belgeden EÜR/UStVA'ya kadar kesintisiz takip edilebilir.
2. **Eksiksizlik**: Vergi açısından önemli tüm ticari işlemler eksiksiz kaydedilir.
3. **Doğruluk**: Tutarlar, vergi oranları ve hesap kodlamaları gerçek duruma uygundur.
4. **Zamanında Kayıt**: Nakit gelir ve giderler günlük olarak kaydedilmelidir ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)); nakit dışı işlemler ise makul sürede (genellikle 10 gün içinde veya dönemsel kayıtlarda izleyen ayın sonuna kadar) işlenmelidir.
5. **Düzen**: Hesap kodları, maliyet merkezleri ve kronolojik sıraya göre sistematik dosyalama.
6. **Değiştirilemezlik**: Kesinleştirilen kayıtlar iz bırakmadan değiştirilemez veya silinemez ([§ 146 Abs. 4 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html)).

## EÜRwerk'te Kesinleştirme İlkesi (*Enshrine*)

EÜRwerk'te faturalar ve belgeler net biçimde ayrılmış bir yaşam döngüsünden geçer:

| Durum | Düzenlenebilir mi? | Silinebilir mi? | GoBD Anlamı |
| :--- | :---: | :---: | :--- |
| **Taslak (`DRAFT`)** | Evet | Evet | Hazırlık aşaması, henüz vergi açısından geçerli gönderim yok |
| **Kesinleştirilmiş (`ENSHRINED` / `OPEN` / `PAID`)** | **Hayır** | **Hayır** | Değiştirilemez şekilde kilitli, hash korumalı, denetime uygun arşivlenmiş |
| **İptal Edilmiş (`CANCELLED`)** | **Hayır** | **Hayır** | Düzeltme yalnızca ters yönlü iptal faturası / ters kayıt ile yapılır |

::: danger Kesinleştirilmiş Belgeler Sonradan Silinemez
Bir fatura veya belge kesinleştirildiğinde EÜRwerk vergiyle ilgili tüm alanları (tutarlar, tarih, alıcı, vergi oranı, kalemler) hem kullanıcı arayüzünde hem de veritabanı düzeyinde kilitler. Hatalar GoBD'ye uygun biçimde yalnızca bir **iptal faturası (Stornorechnung)** ile düzeltilir.
:::

## Kriptografik Denetim Günlüğü (Audit-Log)

Güvenlik ve muhasebe açısından önemli her işlem (oluşturma, kesinleştirme, ödeme kaydı, iptal, dışa aktarma) **kriptografik olarak zincirlenmiş bir denetim günlüğüne** (HMAC-SHA-256 hash zinciri) kaydedilir. Önceki kayıtlarda yapılacak herhangi bir müdahale doğrulama zincirini anında bozar.

## Yasal Saklama Süreleri ([§ 147 Abs. 3 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html))

- **10 Yıl**: Defterler, kayıtlar, envanterler, yıl sonu kapanışları, EÜR, muhasebe fişleri, süreç dokümantasyonu (Verfahrensdokumentation).
- **8 Yıl**: Gelen ve giden faturalar (01.01.2025 tarihinden itibaren Bürokrasiyi Azaltma Yasası IV ile 10 yıldan 8 yıla indirilmiştir – [§ 147 Abs. 3 Satz 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html) & [§ 14b Abs. 1 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14b.html)).
- **6 Yıl**: Alınan ve gönderilen ticari mektuplar (ör. teklifler, sipariş onayları).

Süre, belgenin oluşturulduğu takvim yılının sonunda başlar.
