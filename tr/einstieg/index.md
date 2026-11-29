# EÜRwerk'e Genel Bakış

**EÜRwerk**, Alman hukuk ve vergi mevzuatı kapsamında muhasebe ve gelir-gider fazlası hesabı (EÜR) için geliştirilmiş GoBD uyumlu bir web uygulamasıdır. Serbest meslek sahipleri, şahıs işletmeleri, küçük işletmeler (Kleinunternehmer) ve KOBİ'ler için tasarlanmıştır.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 3 EStG</a> (Gelir-Gider Fazlası Hesabı / EÜR) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__141.html" target="_blank" rel="noopener">§ 141 AO</a> (Belirli vergi mükellefleri için defter tutma yükümlülüğü) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__241a.html" target="_blank" rel="noopener">§ 241a HGB</a> (Defter tutma yükümlülüğünden muafiyet)
</div>

## EÜR Kimler İçin Geçerlidir?

[§ 4 Abs. 3 EStG](https://www.gesetze-im-internet.de/estg/__4.html) uyarınca **Gelir-Gider Fazlası Hesabı (EÜR)** ile basitleştirilmiş kâr tespiti esas olarak şu gruplara açıktır:

1. **Serbest Meslek Sahipleri** ([§ 18 EStG](https://www.gesetze-im-internet.de/estg/__18.html) kapsamında) – ciro veya kâr tutarından bağımsız olarak.
2. **Ticari İşletmeler (Gewerbetreibende)**: Ne ticaret hukuku ([§ 241a HGB](https://www.gesetze-im-internet.de/hgb/__241a.html)) ne de vergi hukuku ([§ 141 AO](https://www.gesetze-im-internet.de/ao_1977/__141.html)) uyarınca defter tutma yükümlülüğü bulunmayanlar (güncel sınırlar: takvim yılında ciro 800.000 €'yu **ve** kâr 80.000 €'yu aşmayanlar).
3. **Küçük İşletmeler (Kleinunternehmer)** ([§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) uyarınca).

::: tip Çift Taraflı Muhasebe Dâhil
İşletmeniz defter tutma yükümlülüğü kapsamına girerse veya gönüllü olarak bilanço tutmayı tercih ederse EÜRwerk ayrıca yevmiye defteri, genel hesap planı (SKR03/SKR04), mizan (SuSa), kâr-zarar tablosu (GuV), bilanço ve E-Bilanz hazırlığını da destekler.
:::

## EÜRwerk'in Temel Alanları

- **Satış & E-Fatura**: Teklifler, siparişler, irsaliyeler, ZUGFeRD 2.2 ve XRechnung destekli faturalar, alacak dekontları ve ihtar yönetimi.
- **Belgeler & Demirbaşlar**: OCR metin tanımalı dijital belge yükleme, SHA-256 mükerrer belge kontrolü ve duran varlık muhasebesi (AfA, GWG, Anlage AVEÜR).
- **Bankacılık & Ödemeler**: PSD2 hesap sorgulama (finAPI – şu anda henüz aktif değil), CSV/PayPal içe aktarımı, otomatik ödeme eşleştirme, SEPA dışa aktarımı ve kasa defteri.
- **Vergiler & Raporlar**: Anlage EÜR, ELSTER (ERiC) üzerinden UStVA gönderimi, BWA, DATEV dışa aktarımı ve Controlling analizleri.

## İlgili Sayfalar

- [İlk Adımlar & Kurulum](/tr/einstieg/erste-schritte)
- [GoBD & Kesinleştirme](/tr/einstieg/gobd-grundlagen)
