# Antetli Kâğıt, Baskı Düzeni, Metin Şablonları & Numara Aralıkları

Tüm giden belgelerinizi şirketinizin kurumsal kimliğine uygun biçimde standartlaştırın ve aynı zamanda KDV ile ticaret hukukunun şekil şartlarını eksiksiz karşılayın.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 Abs. 4 Nr. 4 UStG</a> (Ardışık, benzersiz fatura numarası) ·
  <a href="https://www.gesetze-im-internet.de/hgb/__37a.html" target="_blank" rel="noopener">§ 37a HGB</a> /
  <a href="https://www.gesetze-im-internet.de/gmbhg/__35a.html" target="_blank" rel="noopener">§ 35a GmbHG</a> (Ticari mektuplardaki zorunlu bilgiler)
</div>

## 1. Numara Aralıkları (`/settings/documents`)

[§ 14 Abs. 4 Nr. 4 UStG](https://www.gesetze-im-internet.de/ustg_1980/__14.html) uyarınca her fatura, faturayı tanımlamak üzere **benzersiz** biçimde verilmiş **bir veya daha fazla sayı dizisinden oluşan ardışık bir numara** taşımalıdır.

EÜRwerk'te aşağıdakiler için ayrı numara aralıkları yapılandırabilirsiniz:
- Faturalar, iptal faturaları ve alacak dekontları
- Teklifler, sipariş onayları ve irsaliyeler
- Müşteriler (Debitoren) ve tedarikçiler (Kreditoren)

Ön ekler ve yıl yer tutucuları kullanabilirsiniz (ör. `RE-2026-0001`). Numara ataması yalnızca **kesinleştirme** sırasında veritabanında işlem güvenli (transactional) olarak gerçekleştirilir; böylece eşzamanlı çalışmada dahi mükerrer numara oluşmaz.

## 2. Antetli Kâğıt & Baskı Düzeni (`/settings/letterhead`)

- **Özel PDF Antetli Kâğıt**: DIN A4 boyutunda bir PDF şablonu yükleyin (ilk sayfa ve sonraki sayfalar için ayrı ayrı). EÜRwerk fatura içeriğini bunun üzerine hassas biçimde yerleştirir – **DIN 5008** (pencereli zarf) ile uyumludur.
- **Alt bilgide zorunlu kayıtlar**: Sermaye şirketleri (GmbH, UG) veya ticaret siciline kayıtlı tacirler (e. K.) için [§ 37a HGB](https://www.gesetze-im-internet.de/hgb/__37a.html) veya [§ 35a GmbHG](https://www.gesetze-im-internet.de/gmbhg/__35a.html) uyarınca yasal ticari mektup bilgilerini (hukuki statü, merkez, sicil mahkemesi, ticaret sicil numarası, genel müdür) ekleyin.

## 3. Metin Şablonları (`/settings/text-templates`)

**Ayarlar → Metin Şablonları** altında teklifler, faturalar, ihtarlar ve ödeme hatırlatmaları için yeniden kullanılabilir üst ve alt metinler ile e-posta şablonlarını yönetebilirsiniz (ör. ödeme vadeleri, skonto notları, Reverse Charge açıklamaları veya küçük işletme ibareleri).
