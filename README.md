# Quarteng

HTML, CSS ve JavaScript için ücretsiz, üyelik gerektirmeyen, açık kaynak dokümantasyon.

## Özellikler
- Çok sayfalı statik site
- HTML, CSS ve JavaScript referans dokümanları
- Mobil uyumlu arayüz ve açık/koyu tema
- Doküman başlığı arama
- SEO temelleri: sayfa başlıkları, açıklamalar, canonical URL, sitemap.xml, robots.txt ve yapılandırılmış veri
- Harici servis veya backend zorunluluğu yok

## Yerel kullanım
Dosyaları indirdikten sonra `index.html` dosyasını tarayıcıda açabilirsin. Daha gerçekçi yerel test için bir statik sunucu kullan:

```bash
python -m http.server 8000
```

Ardından `http://localhost:8000` adresini aç.

## GitHub Pages yayını
1. GitHub'da `quarteng` hesabı/organizasyonu altında `quarteng.github.io` isimli public repository oluştur.
2. Bu klasörün içeriğini repository köküne yükle.
3. Repository Settings → Pages bölümünden `Deploy from a branch` seçeneğini ve `main` / `/(root)` yolunu seç.
4. Yayınlandıktan sonra `https://quarteng.github.io/` adresini kontrol et.

> Eğer özel bir alan adı kullanacaksan canonical, Open Graph ve sitemap adreslerini gerçek alan adına göre güncelle.

## Katkı
Hataları GitHub Issues üzerinden bildirebilir, pull request gönderebilirsin.

## İletişim
mdev.team@proton.me

## Geliştirici
Mehmet Şahin

## Lisans
MIT. Ayrıntılar için `LICENSE` dosyasına bak.
