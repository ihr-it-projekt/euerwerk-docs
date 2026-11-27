# Abonelik, Faturalama & İptal

EÜRwerk tarifenizi, abonelik faturalarınızı ve tavsiye ödüllerinizi hesap bölümünde şeffaf biçimde yönetebilirsiniz.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://www.gesetze-im-internet.de/bgb/__312k.html" target="_blank" rel="noopener">§ 312k BGB</a> (Elektronik ticarette tüketici sözleşmelerinin feshi / iptal düğmesi) ·
  <a href="https://www.gesetze-im-internet.de/ustg_1980/__14.html" target="_blank" rel="noopener">§ 14 UStG</a> (İşletme gideri indirimi için usulüne uygun abonelik faturaları)
</div>

## 1. Tarife & Ödeme İşlemleri (`/account/subscription`)

- **Tarife özeti & geçiş**: `/pricing` altında hizmet kapsamlarını (ör. belge sayısı, banka bağlantıları, ekip üyeleri) karşılaştırın ve aylık ile yıllık faturalama arasında esnek biçimde geçiş yapın.
- **Stripe ile güvenli ödeme**: Ödeme araçları (SEPA otomatik ödeme, kredi kartı) doğrudan PCI-DSS sertifikalı ödeme hizmet sağlayıcısı Stripe üzerinden işlenir – EÜRwerk tam kart verilerini saklamaz.
- **Abonelik faturaları (`/account/subscription/invoices`)**: Her tahsilat için otomatik olarak doğrudan işletme gideri olarak kaydedebileceğiniz usulüne uygun bir PDF / e-fatura alırsınız.

## 2. Tavsiye Programı (`/account/referrals`)

EÜRwerk'i tavsiye edin: Kişisel davet bağlantınız üzerinden kayıt olan işletmeler ve tavsiye eden olarak siz, aktif kampanyaya bağlı olarak aboneliğinizde indirim/kredi kazanırsınız.

## 3. İptal & Veri Dışa Aktarımı (`/account/subscription/cancel`)

Aboneliğinizi dilediğiniz zaman mevcut fatura döneminin sonu itibarıyla doğrudan çevrimiçi olarak iptal edebilirsiniz ([§ 312k BGB](https://www.gesetze-im-internet.de/bgb/__312k.html)).

::: tip İptal Öncesinde Verilerinizi Yedekleyin
[§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html) uyarınca yasal saklama yükümlülüğünüzü eksiksiz yerine getirebilmek için erişiminiz sona ermeden önce tüm faturaları, belgeleri ve [DATEV kayıt yığınınızı](/tr/steuern/ebilanz-steuerberater) mutlaka dışa aktarın.
:::
