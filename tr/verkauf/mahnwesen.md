# İhtar Süreci & Gecikme Faizleri

Bir giden fatura ödeme vadesi dolduktan sonra ödenmeden kalırsa, EÜRwerk'teki **İhtar Süreci** (`/invoices/reminders`) alacağınızı hukuken güvenli biçimde tahsil etmenize yardımcı olur.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/bgb/__286.html" target="_blank" rel="noopener">§ 286 BGB</a> (Borçlunun temerrüdü) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__288.html" target="_blank" rel="noopener">§ 288 BGB</a> (Gecikme faizleri &amp; 40 € gecikme tazminatı) ·
  <a href="https://www.gesetze-im-internet.de/bgb/__247.html" target="_blank" rel="noopener">§ 247 BGB</a> (Deutsche Bundesbank baz faiz oranı)
</div>

## Ödeme Temerrüdü Ne Zaman Başlar? ([§ 286 BGB](https://www.gesetze-im-internet.de/bgb/__286.html))

- **Takvime bağlı ödeme vadesi ile**: Faturada somut bir tarih belirlenmişse (ör. *"15.05. tarihine kadar ödenmelidir"*), [§ 286 Abs. 2 Nr. 1 BGB](https://www.gesetze-im-internet.de/bgb/__286.html) uyarınca önceden ihtar çekilmese dahi ertesi gün otomatik olarak temerrüt başlar.
- **30 gün kuralı**: En geç faturanın **vadesinden ve tebliğinden itibaren 30 gün sonra** temerrüt oluşur ([§ 286 Abs. 3 BGB](https://www.gesetze-im-internet.de/bgb/__286.html)). Ancak tüketicilerde (B2C) bu hüküm yalnızca faturada bu hukuki sonuca açıkça dikkat çekilmişse geçerlidir!

## Yasal Gecikme Faizleri & Maktu Tutar ([§ 288 BGB](https://www.gesetze-im-internet.de/bgb/__288.html))

| Müşteri Grubu | Yasal Gecikme Faiz Oranı | Gecikme Maktu Tutarı |
| :--- | :--- | :--- |
| **Tüketiciler (B2C)** | Baz faiz oranının **5 puan** üzerinde ([§ 288 Abs. 1 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | Yasal maktu tutar yok (yalnızca temerrüt sonrası fiilen doğan ihtar masrafları) |
| **İşletmeler (B2B)** | Baz faiz oranının **9 puan** üzerinde ([§ 288 Abs. 2 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) | **40,00 € maktu tutar** ([§ 288 Abs. 5 BGB](https://www.gesetze-im-internet.de/bgb/__288.html)) |

::: info İhtar Ücretleri & Gecikme Faizlerinde KDV
Gerçek gecikme faizleri, ihtar ücretleri ve 40 € maktu tutar vergi hukuku açısından **tazminat** niteliğindedir ve bu nedenle **KDV'ye tabi değildir** (ihtar ücretlerine KDV eklemeyin).
:::

## EÜRwerk'te İhtar Kademeleri

1. **Ödeme Hatırlatması (Kademe 0/1)**: Ödeme vadesinin aşılmasının ardından ücret yansıtılmayan nazik hatırlatma.
2. **1. ve 2. İhtar**: Yapılandırılabilir ihtar süresi, günlük bazda gecikme faizinin otomatik hesaplanması ve isteğe bağlı ihtar ücretleri / B2B maktu tutarı.
3. **Son İhtar / Devir**: Yargısal ödeme emri (gerichtliches Mahnverfahren) veya tahsilat (Inkasso) süreci başlatılmadan önce kesin süre tanınması.
4. **Gönderim ve Kayıt**: Oluşturulan tüm ihtarlar PDF olarak arşivlenir ve doğrudan ilgili fatura üzerinde kayıt altına alınır.
