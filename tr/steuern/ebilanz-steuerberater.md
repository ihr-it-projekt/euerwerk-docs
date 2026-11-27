# DATEV Dışa Aktarımı, E-Bilanz & Mali Müşavir Erişimi

EÜRwerk, özel **Mali Müşavir Erişimi**, standartlaştırılmış **DATEV dışa aktarımları** ile **E-Bilanz** ve vergi incelemesi hazırlıkları sayesinde mali müşavirlik büronuzla sorunsuz biçimde çalışır.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 Abs. 6 AO</a> (Makine ile değerlendirilebilirlik / vergi incelemesinde veri erişimi) ·
  <a href="https://www.gesetze-im-internet.de/estg/__5b.html" target="_blank" rel="noopener">§ 5b EStG</a> (Bilançoların elektronik iletimi – E-Bilanz)
</div>

## Mali Müşavir Erişimi (`/tax/accountant`)

**`ACCOUNTANT`** rolü üzerinden mali müşavirinizi doğrudan kiracınıza davet edebilirsiniz:
- Faturalar, belgeler, yevmiye, EÜR, UStVA ve raporlar için **okuma ve dışa aktarma yetkileri**.
- Hesap ayarları veya abonelikler üzerinde **yazma veya silme yetkisi yoktur**.
- **Tam izlenebilirlik**: Tüm erişimler ve dışa aktarımlar denetim günlüğünde (Audit-Log) kaydedilir.

## DATEV Dışa Aktarımı (EXTF & Belge Görselleri)

EÜRwerk, DATEV Kanzlei-Rechnungswesen içine doğrudan içe aktarım için DATEV uyumlu dışa aktarım paketleri oluşturur:
- **Kayıt Yığını (`EXTF_Buchungsstapel_*.csv`)**: Borç/alacak hesapları (SKR03/SKR04), BU anahtarları, belge tarihi, belge alanı 1, kayıt metni ve maliyet merkezleriyle birlikte kesinleştirilmiş tüm kayıtları içerir.
- **Ana Veriler (Debitoren/Kreditoren)**: Kişi numaraları ve adres bilgileri.
- **Belge Görselleri ZIP'i**: Dijital belge görseli paylaşımı için bağlantılı PDF ve e-fatura belgeleri.

## E-Bilanz Hazırlığı (`/tax/ebilanz`)

Bilanço tutma yükümlülüğü bulunan işletmeler için ([§ 5b EStG](https://www.gesetze-im-internet.de/estg/__5b.html)) EÜRwerk, genel hesapları resmî HGB taksonomisine eşler ve elektronik gönderim için geçiş ve kapanış verilerini hazırlar.
