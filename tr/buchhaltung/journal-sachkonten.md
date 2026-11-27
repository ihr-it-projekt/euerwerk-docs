# Çift Taraflı Muhasebe, Yevmiye Defteri & Genel Hesaplar

Klasik gelir-gider fazlası hesabının (EÜR) yanı sıra EÜRwerk, arka planda **SKR03** veya **SKR04** temelinde **Borç ve Alacak** esasına dayanan eksiksiz bir **çift taraflı muhasebe sistemi** yürütür.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__238.html" target="_blank" rel="noopener">§ 238 HGB</a> (Defter tutma yükümlülüğü &amp; usulüne uygun muhasebe ilkeleri) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__239.html" target="_blank" rel="noopener">§ 239 HGB</a> (Ticari defterlerin tutulması) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__140.html" target="_blank" rel="noopener">§ 140 AO</a> (Türev defter tutma yükümlülüğü)
</div>

## 1. Yevmiye Defteri (`/accounting/journal`)

**Yevmiye (Ana Kayıt Defteri)** tüm muhasebe fişlerini kronolojik olarak listeler:
- **Otomatik muhasebe kayıtları**: Kesinleştirilen her fatura, her belge, her ödeme ve her amortisman otomatik olarak dengeli bir Borç-Alacak yevmiye kaydı oluşturur.
- **Manuel kayıtlar**: Virmanlar, şahsi kullanım payları, dönemsellik kayıtları veya düzeltmeler için yetkili roller manuel muhasebe kayıtları girebilir. EÜRwerk bu sırada kesin olarak **Toplam Borç = Toplam Alacak** (çift taraflı muhasebe) kuralını zorunlu kılar.
- **GoBD kilidi**: Kesinleştirilmiş kayıtlar değiştirilemez ve yalnızca ters kayıt (genel tersleme / Generalumkehr) ile düzeltilebilir.

## 2. Genel Hesaplar / Büyük Defter (`/accounting/ledger`)

**Büyük Defter** içinde tüm hareketleri tek tek hesaplara göre ayrılmış olarak görüntülersiniz (ör. SKR03'te `1200 Banka`, `8400 %19 KDV'li Satış Gelirleri`, `4210 Kira` veya SKR04'teki karşılıkları):
- Mali yıl, dönem ve maliyet merkezine göre filtreleme
- Güncel hesap bakiyesi (açılış bakiyesi, borç/alacak toplamları, kapanış bakiyesi)
- Muhasebe kaydından bağlantılı orijinal belgeye (PDF / e-fatura) doğrudan geçiş
