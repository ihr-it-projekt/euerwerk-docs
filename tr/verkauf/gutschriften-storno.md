# Alacak Dekontları & İptal Faturaları

Alman vergi hukukunda **iptal faturası (ticari fatura düzeltmesi / Stornorechnung)** ile **KDV hukuku anlamında alacak dekontu (umsatzsteuerliche Gutschrift)** kesin biçimde birbirinden ayrılır. EÜRwerk her iki yöntemi de net olarak ayrı biçimde destekler.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 2 Satz 2 &amp; Abs. 4 Nr. 10 UStG</a> (KDV hukuku anlamında alacak dekontu / Gutschrift) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__17.html" target="_blank" rel="noopener">§ 17 UStG</a> (Matrah değişikliği) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14c.html" target="_blank" rel="noopener">§ 14c UStG</a> (Hatalı vergi gösterimi)
</div>

## Önemli Hukuki Fark

| Özellik | İptal Faturası / Fatura Düzeltmesi (Stornorechnung) | KDV Alacak Dekontu (`/credit-notes`) |
| :--- | :--- | :--- |
| **Amaç** | Daha önce kesilmiş bir giden faturanın iptali veya tutarının azaltılması | **Hizmet alıcısı** tarafından yapılan hesaplaşma (ör. komisyonlar, affiliate ödemeleri) |
| **Düzenleyen** | Hizmeti sunan işletme | Müşteri / işveren (önceden anlaşma üzerine) |
| **Zorunlu başlık** | "Stornorechnung" (İptal Faturası) veya "Rechnungskorrektur" (Fatura Düzeltmesi) – orijinal faturaya atıfla | Zorunlu olarak **"Gutschrift"** ibaresi ([§ 14 Abs. 4 Nr. 10 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html)) |

::: warning "Gutschrift" Kavramına Dikkat
Basit bir fatura düzeltmesi veya iade için asla **"Gutschrift"** sözcüğünü kullanmayın; aksi hâlde vergi dairesi bunu ters yönlü bir hizmetin faturalanması olarak değerlendirebilir ([§ 14c UStG](https://www.gesetze-im-internet.de/ustg_1980/__14c.html)). EÜRwerk bu nedenle iptalleri açıkça **Stornorechnung** (İptal Faturası) olarak etiketler.
:::

## EÜRwerk'te İptal Faturası Oluşturma

1. `/invoices` altında kesinleştirilmiş faturayı açın.
2. **İptal Et / İptal Faturası Oluştur** seçeneğine tıklayın.
3. EÜRwerk otomatik olarak negatif tutarlara, kendi ardışık numarasına ve orijinal fatura numarası ile tarihine açık atfa sahip bir karşı belge oluşturur.
4. Her iki belge de [GoBD](/tr/einstieg/gobd-grundlagen) uyarınca değiştirilemez biçimde arşivlenir.

## KDV Alacak Dekontlarını Yönetme (`/credit-notes`)

**Alacak Dekontları** altında [§ 14 Abs. 2 Satz 2 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) uyarınca gerçek alacak dekontları oluşturur ve muhasebeleştirirsiniz. Bunun ön koşulu hizmet sağlayıcı ile önceden yapılmış bir anlaşma ve onun vergi numarasının veya USt-IdNr. bilgisinin doğru şekilde belirtilmesidir.
