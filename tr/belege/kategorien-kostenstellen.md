# Muhasebe Kategorileri, Maliyet Merkezleri, Etiketler & Reverse Charge

Doğru hesap kodlaması, her gelir ve giderin otomatik olarak **Anlage EÜR**, **UStVA** ve **BWA** raporlarınızda doğru satıra yerleşmesini sağlar.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__13b.html" target="_blank" rel="noopener">§ 13b UStG</a> (Hizmet alıcısının vergi mükellefiyeti / Reverse Charge) ·
  <a href="https://www.gesetze-im-internet.de/estg/__4.html" target="_blank" rel="noopener">§ 4 Abs. 5 EStG</a> (İndirilemeyen işletme giderleri, ör. ağırlama %70 / hediyeler 50 €)
</div>

## 1. Muhasebe Kategorileri (SKR03 / SKR04)

Her belge, dahili olarak uygun genel muhasebe hesabına (SKR03 veya SKR04) ve ilgili EÜR satır koduna eşlenen bir muhasebe kategorisine atanır – ör.:
- **Mekân Giderleri / Kira**, **Telefon & İnternet**, **Yazılım & Lisanslar**, **Seyahat Giderleri**, **Reklam & Pazarlama**
- **Sınırlı İndirilebilir İşletme Giderleri ([§ 4 Abs. 5 EStG](https://www.gesetze-im-internet.de/estg/__4.html))**:
  - **İş amaçlı ağırlama giderleri (Bewirtungskosten)**: Gelir vergisi açısından **%70** oranında indirilebilir (usulüne uygun ağırlama belgesiyle KDV'nin %100'ü indirilebilir).
  - **İş ortaklarına verilen hediyeler**: Alıcı ve yıl başına **50,00 € net** tutara kadar (2024'ten itibaren Büyüme Fırsatları Yasası ile 35 €'dan 50 €'ya yükseltilmiştir) indirilebilir ve ayrı olarak kaydedilmelidir.

## 2. Yurt Dışı Faturalarda Reverse Charge ([§ 13b UStG](https://www.gesetze-im-internet.de/ustg_1980/__13b.html))

AB üyesi başka bir ülkedeki (ör. Google Ireland, Meta, AWS, SaaS sağlayıcıları) veya üçüncü bir ülkedeki bir işletmeden Alman KDV'si gösterilmeyen bir hizmet faturası aldığınızda kural olarak **Reverse Charge yöntemi** uygulanır:
- **Vergi sorumluluğunun devri**: Hizmet alıcısı olarak Alman KDV'sini (%19) siz borçlanırsınız ve bunu UStVA'da beyan edersiniz (KZ 46/47).
- **İndirilecek KDV**: Tam KDV indirim hakkına sahipseniz aynı tutarı aynı UStVA içinde tekrar indirilecek KDV olarak düşersiniz (KZ 67) – normal vergilendirmeye tabi işletmeler için sonuç nötrdür.
- **Küçük işletmeler için önemli**: [§ 19 UStG](https://www.gesetze-im-internet.de/ustg_1980/__19.html) kapsamındaki küçük işletmeler de Reverse Charge gelen faturalarında %19 KDV'yi vergi dairesine ödemek zorundadır; ancak indirilecek KDV olarak **düşemezler**!

## 3. Maliyet Merkezleri & Etiketler (Tags)

- **Maliyet Merkezleri (Kostenstellen)** (`/reports/cost-centres`): Gelir ve giderleri belirli projelere, iş kollarına veya şubelere atayarak kârlılıklarını ayrı ayrı analiz edin.
- **Etiketler (Tags)**: Faturaları, belgeleri ve kişileri hızlıca filtrelemek için serbestçe seçilebilen anahtar kelimeler.
