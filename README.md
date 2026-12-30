# ResolveIT - IT Help Desk & Ticket Management System

## Proje Hakkında

ResolveIT, şirket çalışanlarının teknik destek taleplerini
oluşturmasını ve IT personelinin bu talepleri yönetmesini
sağlayan bir REST API projesidir.

Software Persona Backend Geliştirme eğitimi kapsamında geliştirilmiştir.

## Kullanılan Teknolojiler

- JavaScript
- Node.js
- Express.js
- JSON
- Postman

## Özellikler

- Ticket oluşturma, listeleme, güncelleme ve silme
- ID üzerinden ticket sorgulama
- İş yüküne göre otomatik personel atama
- SLA ve geciken taleplerin tespiti
- Yönetim raporları
- Logger middleware
- JSON dosyasında kalıcı veri saklama

## Kurulum ve Çalıştırma

Projeyi GitHub üzerinden indirin ve proje klasöründe
terminal açın.

Bağımlılıkları yükleyin:

```bash
npm install
```

Sunucuyu başlatın:

```bash
node server.js
```

PowerShell npm hatası verirse npm.cmd install kullanın.

Sunucu adresi: http://localhost:3001

## API Endpoints

| Method | Endpoint | Açıklama |
|---|---|---|
| GET | /tickets | Tüm talepler |
| GET | /tickets/:id | Talep detayı |
| POST | /tickets | Yeni talep |
| PUT | /tickets/:id | Talep güncelleme |
| DELETE | /tickets/:id | Talep silme |
| PATCH | /tickets/:id/assign | Otomatik atama |
| GET | /tickets/overdue | Geciken talepler |
| GET | /tickets/summary | Yönetim raporu |

## Testler

API testleri Postman ile gerçekleştirilmiştir.
Test ekran görüntüleri screenshots klasöründedir.

## Proje Kapsamı

Proje eğitim amaçlıdır. Veriler JSON dosyalarında
saklanmaktadır. Kullanıcı kimlik doğrulaması ve kapsamlı
veri doğrulama bu sürümde bulunmamaktadır.

## Geliştirici

Baturay Balakçı
Bahçeşehir Üniversitesi - Yazılım Mühendisliği