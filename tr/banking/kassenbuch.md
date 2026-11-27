# Kasa Defteri & Nakit Yönetimi

İşletmeniz nakit tahsilat yapıyorsa veya bir işletme kasasından nakit harcamalar gerçekleştiriyorsa, EÜRwerk içinde `/banking` altında ayrı bir ödeme hesabı olarak **GoBD uyumlu bir kasa defteri** tutabilirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146.html" target="_blank" rel="noopener">§ 146 Abs. 1 Satz 2 AO</a> (Kasa gelir ve giderlerinin günlük kaydı) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146a.html" target="_blank" rel="noopener">§ 146a AO</a> (Elektronik kayıt sistemleri / TSE) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__146b.html" target="_blank" rel="noopener">§ 146b AO</a> (Kasa denetimi / Kassen-Nachschau)
</div>

## Mali İdarenin Nakit İçin Katı Kuralları

Vergi incelemelerinde ve habersiz **kasa denetimlerinde (Kassen-Nachschau)** ([§ 146b AO](https://www.gesetze-im-internet.de/ao_1977/__146b.html)) vergi dairesi nakit kasaları özellikle titiz inceler. EÜRwerk temel yükümlülüklere uymanıza yardımcı olur:

1. **Kasa sayımına uygunluk (Kassensturzfähigkeit)**: EÜRwerk'teki hesaplanan kasa bakiyesi her an kasada fiilen bulunan nakit parayla örtüşmelidir.
2. **Negatif kasa bakiyesi olamaz**: Fiziksel bir nakit kasa asla `0,00 €` altına düşemez. EÜRwerk negatif bakiyeye yol açacak kayıtları uyarır veya engeller.
3. **Günlük kayıt ([§ 146 Abs. 1 Satz 2 AO](https://www.gesetze-im-internet.de/ao_1977/__146.html))**: Nakit gelir ve giderler, benzersiz bir belgeyle (makbuz, kendi düzenlediğiniz belge / Eigenbeleg veya Z raporu) birlikte günlük olarak kaydedilmelidir.
4. **Değiştirilemezlik**: Kesinleştirilmiş kasa kayıtları artık silinemez veya üzerine yazılamaz; yalnızca izlenebilir bir ters kayıt ile düzeltilebilir.

::: warning Elektronik Yazarkasalar (TSE) Hakkında Not
Elektronik bir yazarkasa sistemi (POS kasa) kullanıyorsanız bu sistem [§ 146a AO](https://www.gesetze-im-internet.de/ao_1977/__146a.html) uyarınca **Teknik Güvenlik Donanımı (TSE)** zorunluluğuna ve vergi dairesine bildirim yükümlülüğüne tabidir. EÜRwerk, gün sonu raporlarının (Z-Bon) aktarıldığı muhasebe amaçlı kasa defteri olarak işlev görür ve sertifikalı bir POS yazarkasanın yerini almaz.
:::
