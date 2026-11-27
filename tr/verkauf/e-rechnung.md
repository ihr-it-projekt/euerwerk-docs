# E-Fatura (ZUGFeRD 2.2 & XRechnung)

EÜRwerk, **EN 16931** Avrupa standardına uygun yapılandırılmış elektronik faturaların hem **oluşturulmasını** hem de **alınmasını ve doğrulanmasını** destekler.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 1 UStG</a> (Elektronik faturanın tanımı) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__27.html" target="_blank" rel="noopener">§ 27 Abs. 38 UStG</a> (2025–2028 geçiş düzenlemeleri) ·
  <a href="https://www.gesetze-im-internet.de/erechv/" target="_blank" rel="noopener">E-Fatura Yönetmeliği (ERechV)</a> (kamu kurumları)
</div>

## 2025'ten İtibaren Almanya'da B2B Faturalar İçin Neler Geçerlidir?

Büyüme Fırsatları Yasası (Wachstumschancengesetz) ile Almanya içi işletmeler arası (**B2B**) ticarette **e-fatura** zorunlu hâle getirilmiştir:

- **01.01.2025'ten itibaren (Alma zorunluluğu)**: Küçük işletmeler dâhil Almanya'daki her işletme, yapılandırılmış e-faturaları (ZUGFeRD / XRechnung) alabilmek ve GoBD'ye uygun olarak orijinal formatında arşivleyebilmek zorundadır.
- **Gönderim için geçiş süreleri ([§ 27 Abs. 38 UStG](https://www.gesetze-im-internet.de/ustg_1980/__27.html))**:
  - **31.12.2026'ya kadar**: Kâğıt ve PDF faturalar (diğer faturalar) B2B alanında genel olarak hâlâ geçerlidir (PDF için alıcının onayı gerekir).
  - **31.12.2027'ye kadar**: Önceki yıl cirosu **800.000 €**'ya kadar olan işletmeler diğer faturaları düzenlemeye devam edebilir.
  - **01.01.2028'den itibaren**: Almanya içi vergiye tabi B2B işlemlerinde tam e-fatura zorunluluğu.
- **İstisnalar**: 250 €'ya kadar küçük tutarlı faturalar ([§ 33 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__33.html)), yolcu biletleri ([§ 34 UStDV](https://www.gesetze-im-internet.de/ustdv_1980/__34.html)) ve § 4 Nr. 8–29 UStG kapsamında vergiden muaf hizmetler. [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) uyarınca küçük işletmeler de **düzenleme** zorunluluğundan muaftır (ancak alma zorunluluğundan muaf değildir).

## EÜRwerk'te Desteklenen Formatlar

| Format | Yapı | Tipik Kullanım |
| :--- | :--- | :--- |
| **ZUGFeRD 2.2 (EN 16931 / Comfort)** | Gömülü yapılandırılmış XML dosyası (`factur-x.xml`) içeren hibrit PDF/A-3 | B2B standardı – hem insan tarafından okunabilir (PDF) hem de makine tarafından okunabilir (XML) |
| **XRechnung (CII & UBL)** | KoSIT standardına uygun saf XML dosyası | Kamu kurumları (Federal, Eyalet, Belediye) – **Leitweg-ID** dâhil |

## E-Faturaları Alma & Görselleştirme

Gelen ZUGFeRD PDF'lerini veya XRechnung XML dosyalarını **Belgeler** (`/vouchers/new`) bölümüne yüklemeniz yeterlidir:
- EÜRwerk yapılandırılmış XML'i otomatik olarak tanır, tüm başlık, kalem ve vergi verilerini OCR kaybı olmadan hatasız biçimde çıkarır ve entegre **E-Fatura Görüntüleyici** içinde insan tarafından okunabilir bir görünüm oluşturur.
- Orijinal XML dosyası değiştirilmeden nesne depolama alanında saklanır ([§ 147 Abs. 1 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html)).
