# Boyundere Köyü – Köy Web Sitesi

React + MUI (frontend) · Spring Boot 3 + PostgreSQL (backend)

## Çalıştırma
**Kısa yol (Windows):** PostgreSQL çalışırken `baslat.bat` dosyasına çift tıklayın. Backend ve frontend ayrı pencerelerde açılır.

Elle çalıştırmak için:
1. Veritabanı:  `docker compose up -d`   (yoksa `egitim_db` adlı bir PostgreSQL veritabanı açın, bilgiler `backend/src/main/resources/application.yml` içinde)
2. Backend:     `cd backend && mvn spring-boot:run`   → http://localhost:8080  (Java 17+)
3. Frontend:    `cd frontend && npm install && npm run dev`   → http://localhost:5173

## Yönetim paneli
- Adres: http://localhost:5173/yonetim
- Giriş bilgileri: proje kökündeki `secrets.yml` (depoya eklenmez). İlk kurulumda `secrets.example.yml` dosyasını bu adla kopyalayıp doldurun; dosya yoksa ortam değişkenleri kullanılır.
- Canlıya almadan önce `ADMIN_USER`, `ADMIN_PASS` ve `JWT_SECRET` ortam değişkenlerini mutlaka değiştirin.
  (Yönetici hesabı her açılışta bu değerlere göre güncellenir; şifre değiştirmek için değeri değiştirip backend'i yeniden başlatın.)

## Özelleştirme
- Köy adı, slogan, iletişim, harita konumu: `frontend/src/config.js`
- Renkler ve yazı tipleri: `frontend/src/theme.js`
- Yüklenen fotoğraflar proje kökündeki `uploads/` klasörüne kaydedilir.

## Google'da görünme
1. `frontend/.env` içinde `VITE_SITE_URL` değerine alan adını yazın ve `npm run build` çalıştırın (`robots.txt` ve `sitemap.xml` `dist/` içinde oluşur).
2. Sunucu, bulunamayan adreslerde `index.html` döndürmelidir (örn. nginx: `try_files $uri /index.html;`).
3. Google Search Console'da siteyi doğrulayıp `sitemap.xml` adresini gönderin.

Başlık ve açıklama `frontend/src/config.js` içindeki `SEO` bölümündedir. Kişi adı içeren sayfalar ve yönetim paneli `noindex` ile aramalara kapalıdır.

## Servis logları
Tüm REST servis çağrıları AOP ile (`ServiceLogAspect`) `service_log` tablosuna yazılır: zaman, kullanıcı, adres, metot, süre, sonuç ve hata.
Parametre değerleri kaydedilmez. Saklama süresi `application.yml` içindeki `app.service-log.retention-days` ile ayarlanır (30 gün).
```sql
select * from service_log order by created_at desc limit 50;
```

## API
| Yöntem | Adres | Yetki |
|---|---|---|
| GET | /api/announcements, /api/announcements/{id} | Herkes |
| POST/PUT/DELETE | /api/announcements[/{id}] | Yönetici |
| GET | /api/gallery | Herkes |
| POST (multipart `file`, `title`) / DELETE | /api/gallery[/{id}] | Yönetici |
| POST | /api/auth/login | Herkes |
| GET (yalnızca onaylılar) / POST | /api/guestbook, /api/villagers | Herkes |
| GET | /api/admin/guestbook, /api/admin/villagers | Yönetici |
| PUT `…/{id}/approve`, DELETE `…/{id}` | /api/admin/guestbook, /api/admin/villagers | Yönetici |
