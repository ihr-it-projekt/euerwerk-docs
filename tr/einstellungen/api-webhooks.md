# REST-API v1, OpenAPI (Scalar) & Webhook'lar

EÜRwerk, e-ticaret sistemlerini, CRM araçlarını veya kendi otomasyonlarınızı bağlamanız için tam tipli bir **REST-API (`/api/v1/...`)** ve **giden Webhook'lar** sunar.

## 1. Etkileşimli OpenAPI 3.1 Dokümantasyonu (Scalar)

Eksiksiz ve her zaman güncel API spesifikasyonu doğrudan EÜRwerk kurulumunuzda erişilebilirdir:
- **Etkileşimli arayüz (Scalar)**: `/api/docs` (veya `/docs` üzerinden yönlendirme)
- **OpenAPI şeması (JSON)**: `/api/openapi.json`

API'nin tüm girdileri sunucu tarafında **Zod** ile katı biçimde doğrulanır; tüm uç noktalar web arayüzüyle aynı kiracı ayrımına (Row-Level Security) ve GoBD kesinleştirme kurallarına tabidir.

## 2. API Belirteçlerini Yönetme (`/account/api-tokens`)

- **Hesap → API Belirteçleri** altında açıklayıcı bir ad ve isteğe bağlı son kullanma tarihiyle kişisel erişim belirteçleri (token) oluşturun.
- **Güvenlik**: Açık metin belirteç yalnızca oluşturma sırasında **bir kez** gösterilir ve veritabanında yalnızca kriptografik özet (hash) olarak saklanır.
- Belirteci HTTP üstbilgisinde gönderin:

```http
Authorization: Bearer <API_TOKEN_INIZ>
```

## 3. Giden Webhook'lar (`/account/webhooks`)

EÜRwerk'te olaylar gerçekleştiğinde (ör. `invoice.enshrined`, `invoice.paid`, `voucher.created`) harici sistemlerin gerçek zamanlı olarak bilgilendirilmesini sağlayın:
- **Kriptografik imza**: Her webhook çağrısı, uç nokta başına tanımlı bir gizli anahtar (HMAC-SHA-256) ile imzalanır; böylece alıcı sunucunuz değiştirilmemiş ham gövdenin (Raw Body) gerçekliğini doğrulayabilir.
- **SSRF koruması**: EÜRwerk, özel veya dahili ağlara (Loopback, RFC 1918, bulut meta verileri) yönelen giden webhook hedeflerini engeller.
- **Yeniden denemeler & teslimat günlüğü**: Başarısız teslimatlar kaydedilir ve otomatik olarak yeniden denenir.
