# Aile Bütçesi – PWA kurulumu

Bu klasördeki dosyaları GitHub Pages'e yükleyip iPhone'da ana ekrana ekleyerek uygulama gibi kullanabilirsin. Xcode, imzalama ya da süre dolması yok.

## 1. GitHub'a yükle
1. github.com → sağ üstte **+** → **New repository**
2. Ad: `aile-butcesi` · **Public** seç (GitHub Pages ücretsiz planda public depo ister; kodun görünür ama kayıtların sadece telefonunda durur) → **Create repository**
3. Açılan sayfada **uploading an existing file** bağlantısına tıkla, bu klasördeki tüm dosyaları sürükle (index.html, sw.js, manifest.webmanifest, 3 simge) → **Commit changes**

## 2. GitHub Pages'i aç
1. Depoda **Settings** → soldan **Pages**
2. Source: **Deploy from a branch** · Branch: **main** · klasör: **/ (root)** → **Save**
3. 1–2 dakika sonra adres görünür: `https://KULLANICI-ADIN.github.io/aile-butcesi/`

## 3. iPhone'a kur
1. Adresi **Safari**'de aç
2. **Paylaş** → **Ana Ekrana Ekle** → **Ekle**
3. Uygulamayı artık ana ekrandaki "Bütçe" simgesinden aç

## 4. Eski verileri taşı
1. Claude'daki eski uygulamada **Bütçe** sekmesi → **Excel için dışa aktar (CSV)** → dosyayı kaydet
2. Yeni uygulamada **Bütçe** → **Yedekten / CSV'den yükle** → o dosyayı seç
3. Sabit giderleri ve bütçe hedeflerini bir kez yeniden gir (CSV sadece hareketleri taşır)

## 5. Claude ile fiş okuma (isteğe bağlı)
Telefondaki okuma toplamı bulamazsa fiş otomatik olarak Claude'a gönderilir.
1. console.anthropic.com → **API Keys** → **Create Key** → anahtarı kopyala
2. **Billing** bölümünden az bir kredi yükle ve aylık harcama limiti koy (fiş başına maliyet bir sentin altında)
3. Uygulamada sağ üstteki ⚙︎ → **Claude API anahtarı** → yapıştır → **Test et**
Anahtar sadece telefonda saklanır; yedeğe ve GitHub'a gitmez.

## 6. Otomatik yedek (GitHub)
Her değişiklikten birkaç saniye sonra tüm veriler özel bir depoya yedeklenir.
1. GitHub'da yeni bir depo aç: ad `aile-butcesi-yedek`, **Private**, "Add a README file" işaretli → Create
2. Sağ üstte profil → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**
   - Expiration: 1 yıl (ya da istediğin süre)
   - Repository access: **Only select repositories** → `aile-butcesi-yedek`
   - Permissions → Repository permissions → **Contents: Read and write**
   - Generate → token'ı kopyala
3. Uygulamada ⚙︎ → token'ı ve depo adını (`kullanıcıadın/aile-butcesi-yedek`) gir → **Kaydet ve yedekle**
4. Yeni telefonda: aynı bilgileri gir → **Geri yükle**
Token süresi dolarsa ana ekrandaki "Yedek hatası" uyarısı çıkar; yeni token üretip girmen yeterli.

## Bilmen gerekenler
- **Kayıtlar telefonda** saklanır. GitHub yedeğini kurduysan otomatik yedeklenir; kurmadıysan ayda bir **Tam yedek al** ile JSON yedeğini iCloud Drive'a kaydet.
- **Fiş okuma** telefonda çalışır (Tesseract.js). İlk kullanımda Türkçe dil dosyası indirilir (birkaç MB, internet gerekir), sonrası daha hızlıdır. En iyi sonuç için fişi düz bir yüzeyde, iyi ışıkta ve yakından çek. Okunan bilgileri kaydetmeden önce kontrol et.
- **Güncelleme:** Dosyaları GitHub'da değiştirince uygulama bir sonraki açılışta yeni sürümü alır (gerekirse uygulamayı kapatıp yeniden aç).
- Uygulamayı ana ekrandan sildiğinde kayıtlar da silinir — önce yedek al.
