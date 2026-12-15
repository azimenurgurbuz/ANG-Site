# Azime Nur Gürbüz · Kişisel Web Sitesi

Sade HTML ve CSS ile yapılmış tek sayfalık bir site.

## Dosyalar

| Dosya / klasör | Ne işe yarar |
|---|---|
| `index.html` | Sitedeki **bütün yazılar** burada. |
| `css/style.css` | Renkler, yazı tipleri ve yerleşim. |
| `js/site.js` | Küçük yardımcı kodlar (yıl, mesaj formu). Normalde değiştirmeniz gerekmez. |
| `images/profil.jpg` | Giriş bölümündeki profil fotoğrafı. |
| `images/about.jpg` | Hakkımda bölümündeki görsel. |

## Sık yapılan değişiklikler

**Bir yazıyı değiştirmek:** `index.html` dosyasını Not Defteri ile açın,
Ctrl+F ile değiştirmek istediğiniz cümleyi arayın ve yalnızca yazıyı değiştirin.
`<` ve `>` işaretleri arasındaki kodlara dokunmayın. Kaydedip tarayıcıda yenileyin.

**Fotoğrafı değiştirmek:** Yeni fotoğrafı `images` klasörüne `profil.jpg` adıyla
koyun (eskisinin yerine). En az 800x1000 piksel dikey bir fotoğraf en iyi sonucu verir.

**Rengi değiştirmek:** `css/style.css` dosyasının en üstündeki
"1. RENKLER VE YAZI TİPLERİ" bölümünde renk kodunu değiştirin.

**E-posta, WhatsApp, Instagram:** `index.html` içinde "7. İLETİŞİM VE RANDEVU" bölümünde.

**Randevu takvimi:** `index.html` dosyasının en altında, `calLink: "..."` satırı.

## Siteyi bilgisayarda görmek

`index.html` dosyasına çift tıklayın, tarayıcıda açılır.

**KVKK Aydınlatma Metni:** `kvkk.html` dosyası. Mesaj formu, ziyaretçi bu metni
okuduğunu işaretlemeden gönderilemez.

## Google ve alan adı dosyaları (dokunmayın)

| Dosya | Ne işe yarar |
|---|---|
| `CNAME` | Sitenin azimenurgurbuz.com adresinde açılmasını sağlar. Silinmemeli. |
| `robots.txt` | Google'a siteyi tarayabileceğini söyler. |
| `sitemap.xml` | Google'a sitedeki sayfaların listesini verir. Yeni bir sayfa eklenirse buraya da eklenmeli. |

Google'da görünen başlık ve açıklama `index.html` dosyasının en üstündeki
`<title>` ve `description` satırlarındadır.
