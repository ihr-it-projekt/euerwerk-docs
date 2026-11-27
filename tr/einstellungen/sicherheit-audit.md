# Güvenlik, 2FA, Denetim Günlüğü & Veri Koruma (DSGVO)

Muhasebe verileri bir işletmenin en hassas verileri arasındadır. EÜRwerk kiracınızı **DSGVO**, **GoBD** ve **OWASP Top 10** standartlarına uygun biçimde korur.

<div class="legal-box">
  <strong>Yasal Dayanaklar:</strong>
  <a href="https://dsgvo-gesetz.de/art-32-dsgvo/" target="_blank" rel="noopener">Art. 32 DSGVO</a> (İşlemenin güvenliği) ·
  <a href="https://dsgvo-gesetz.de/art-17-dsgvo/" target="_blank" rel="noopener">Art. 17 Abs. 3 lit. b DSGVO</a> (Silme hakkı vs. saklama yükümlülüğü) ·
  <a href="https://www.gesetze-im-internet.de/ao_1977/__147.html" target="_blank" rel="noopener">§ 147 AO</a> (Saklama süreleri)
</div>

## Teknik ve Organizasyonel Güvenlik Önlemleri

### Sıkı Kiracı Ayrımı (Row-Level Security)
PostgreSQL veritabanındaki tüm kiracı verileri veritabanı düzeyinde **Row-Level Security (`FORCE ROW LEVEL SECURITY`)** ile yalıtılmıştır. Bir kiracı teknik olarak başka bir kiracının kayıtlarına asla erişemez.

### İki Faktörlü Kimlik Doğrulama (2FA / TOTP)
**Hesap → Güvenlik** (`/account/security`) altında herhangi bir standart doğrulayıcı uygulama (ör. Aegis, Bitwarden, Google/Microsoft Authenticator) ile iki faktörlü kimlik doğrulamayı etkinleştirebilirsiniz. Ayrıca tek kullanımlık acil durum kurtarma kodları sağlanır.

### Hassas Erişim Bilgilerinin Şifrelenmesi
Hassas entegrasyon verileri (ör. SMTP parolaları, 2FA gizli anahtarları, API belirteçleri) veritabanında **AES-256-GCM** ile şifrelenerek saklanır. Parolalar yalnızca **bcrypt** özeti (hash) olarak tutulur.

### Denetime Uygun Denetim Günlüğü (`/audit`)
Tüm kritik işlemler zaman damgası, kullanıcı bilgisi ve kriptografik **HMAC-SHA-256 zincirlemesi** ile kaydedilir; böylece geçmişte yapılacak herhangi bir sonradan değişiklik anında tespit edilir.

## Veri Koruma & Hesap Silme ([Art. 17 DSGVO](https://dsgvo-gesetz.de/art-17-dsgvo/) vs. [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html))

::: warning Silme Öncesi Yasal Saklama Yükümlülüğü
[Art. 17 Abs. 3 lit. b DSGVO](https://dsgvo-gesetz.de/art-17-dsgvo/) uyarınca, yasal saklama yükümlülüklerinin (ör. [§ 147 AO](https://www.gesetze-im-internet.de/ao_1977/__147.html) gereği 8 veya 10 yıl) bulunduğu ölçüde derhâl silme hakkı geri planda kalır. Hesabınızı iptal etmeden önce kendi arşiviniz için mutlaka eksiksiz **DATEV ve belge dışa aktarımınızı** yedekleyin!
:::
