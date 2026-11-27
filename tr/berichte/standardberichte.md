# Standart Raporlar (BWA, SuSa, GuV, Bilanço, OPOS)

**Raporlar** (`/reports`) bölümünde banka görüşmeleri, mali müşavirler ve güncel işletme yönetimi için tüm klasik ticari analizler gerçek zamanlı olarak hizmetinizdedir.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/hgb/__242.html" target="_blank" rel="noopener">§ 242 HGB</a> (Yıl sonu kapanışı: Bilanço &amp; GuV) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__266.html" target="_blank" rel="noopener">§ 266 HGB</a> (Bilançonun yapısı) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__275.html" target="_blank" rel="noopener">§ 275 HGB</a> (GuV'nin yapısı)
</div>

## Kullanılabilir Raporlar

| Rapor | EÜRwerk Yolu | Amaç & İçerik |
| :--- | :--- | :--- |
| **BWA (İşletme Ekonomik Analizi)** | `/reports/bwa` | Toplam performans, brüt kâr, gider türleri ve geçici sonucun aylık ve kümülatif gösterimi – bankalar ve finansman için standart |
| **Mizan (Summen- und Saldenliste – SuSa)** | `/reports/trial-balance` | Hareket görmüş tüm genel hesapların açılış bakiyesi, aylık/yıllık toplamları (borç/alacak) ve kapanış bakiyesiyle eksiksiz özeti |
| **Kâr ve Zarar Tablosu (GuV)** | `/reports/profit-and-loss` | [§ 275 Abs. 2 HGB](https://www.gesetze-im-internet.de/hgb/__275.html) uyarınca toplam maliyet yöntemine göre gelir ve giderlerin karşılaştırılması |
| **Bilanço** | `/reports/balance-sheet` | [§ 266 HGB](https://www.gesetze-im-internet.de/hgb/__266.html) uyarınca Aktifler (duran ve dönen varlıklar) ile Pasiflerin (öz kaynaklar ve yabancı kaynaklar) karşılaştırılması |
| **Açık Kalemler (OPOS)** | `/reports/open-items` | Vade ve gecikme yapısıyla birlikte ödenmemiş tüm müşteri alacakları (Debitoren) ve tedarikçi borçları (Kreditoren) |
| **Maliyet Merkezi Raporu** | `/reports/cost-centres` | Tanımladığınız maliyet merkezlerine (projeler, departmanlar, şubeler) göre ayrıştırılmış kâr-zarar analizi |

Tüm raporlar döneme göre filtrelenebilir ve PDF veya CSV olarak dışa aktarılabilir.
