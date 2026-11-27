# KDV Ön Beyannamesi (UStVA) & ELSTER (ERiC)

Normal vergilendirmeye tabi işletmeler tahsil ettikleri KDV'yi ve indirilebilir KDV'yi dönemsel olarak **KDV Ön Beyannamesi (UStVA)** ile vergi dairesine bildirir. EÜRwerk tüm satır kodlarını otomatik hesaplar ve **ELSTER (ERiC)** üzerinden resmî elektronik gönderimi destekler.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__18.html" target="_blank" rel="noopener">§ 18 UStG</a> (Vergilendirme usulü &amp; ön beyan dönemi) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__20.html" target="_blank" rel="noopener">§ 20 UStG</a> (Tahsilat esaslı vergilendirme / Ist-Versteuerung) ·
  <a href="https://www.gesetze-im-internet.de/ustdv_1980/__46.html" target="_blank" rel="noopener">§ 46 UStDV</a> (Sürekli süre uzatımı / Dauerfristverlängerung) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13b.html" target="_blank" rel="noopener">§ 13b UStG</a> (Reverse Charge)
</div>

## Ön Beyan Dönemleri & Teslim Süreleri ([§ 18 Abs. 1 & 2 UStG](https://www.gesetze-im-internet.de/ustg_1980/__18.html))

Ön beyan dönemi, bir önceki takvim yılının ödenecek KDV tutarına göre belirlenir (Bürokrasiyi Azaltma Yasası IV uyarınca 2025'ten itibaren güncel eşik değerler):

| Önceki Yıl Ödenecek KDV | Ön Beyan Dönemi | Normal Süre | Sürekli Süre Uzatımı İle ([§ 46 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__46.html)) |
| :--- | :--- | :--- | :--- |
| **9.000 €** üzeri | Aylık | İzleyen ayın 10'u | + 1 ay (1/11 özel ön ödeme ile) |
| **2.000 € – 9.000 €** | Üç aylık (Çeyrek) | Çeyrek bitimini izleyen ayın 10'u | + 1 ay (özel ön ödeme olmadan) |
| **2.000 €**'ya kadar | Yıllık (UStVA'dan muafiyet mümkün) | Yıllık beyanname ile | — |

::: info Tahsilat Esaslı (Ist) vs. Tahakkuk Esaslı (Soll) Vergilendirme
- **Tahsilat esaslı vergilendirmede (Ist-Versteuerung)** ([§ 20 UStG](https://www.gesetze-im-internet.de/ustg_1980/__20.html)) EÜRwerk giden faturalarınızı ancak **ödemenin tahsil edildiği** dönemde dikkate alır.
- **Tahakkuk esaslı vergilendirmede (Soll-Versteuerung)** ([§ 16 UStG](https://www.gesetze-im-internet.de/ustg_1980/__16.html)) ödeme tahsilatından bağımsız olarak **hizmet veya fatura tarihi** esas alınır.
:::

## ELSTER / ERiC Üzerinden Gönderim (`/tax/ustva`)

1. **Önizleme & Tutarlılık Kontrolü**: EÜRwerk vergiyle ilgili tüm kayıtları resmî UStVA satır kodlarında toplar (diğerlerinin yanı sıra %19 için KZ 81, %7 için KZ 86, indirilecek KDV için KZ 66, Reverse Charge için KZ 46/47).
2. **Test Gönderimi**: Gerçek gönderim öncesinde mali idarenin resmî **ERiC-Worker** (ELSTER Rich Client) bileşeni üzerinden doğrulama yapabilirsiniz.
3. **Gerçek Gönderim & İletim Protokolü**: Başarılı iletimin ardından transfer bileti (Transferticket) içeren resmî iletim protokolü GoBD'ye uygun biçimde arşivlenir.
