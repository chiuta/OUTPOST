# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı (denetimler yalnızca simüle edilmiş bir ağda test edilmiştir). **Çevrimdışı:** uygulama ve günlüğü çevrimdışı çalışır; istasyonları denetlemek için internet gerekir (isteğe bağlı: Cloudflare DNS-over-HTTPS ve Canary, varsayılan olarak kapalı).

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Siteleriniz için bir dinleme noktası: yalnızca tarayıcıda çalışan, tek bir HTML dosyasından oluşan bir erişilebilirlik izleyicisi.

**Canlı uygulama:** https://chiuta.github.io/OUTPOST/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

OUTPOST, eklediğiniz sitelerin "yanıt verip vermediğini" tarayıcınızdan denetler, denetimlerin ve kesintilerin geçmişini tutar ve size her istasyon için bir durum ("Temas", "Sessiz", "Zayıf") gösterir. Sunucu, hesap veya telemetri yoktur; istasyon listesi ve günlük tarayıcınızın `localStorage` alanında kalır. İlk açılışta liste boştur (tek tıkla üç örnek istasyon ekleyebilirsiniz).

Uygulamanın arayüzü 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU).

## Özellikler

Kodda ve, mümkün olduğunda, otomatik testlerde (başsız Chromium, simüle edilmiş ağ) doğrulanmıştır:
- İstasyon ekleme (URL, etiket, kategori, alt kategori, sunucu), kategoriye veya sunucuya göre gruplama, sıralama (sağlık, gecikme, ad, en yeni), "yalnızca sorunlular" filtresi.
- "Şimdi dinle" + "Otomatik dinle" (30 sn … 30 dk), 5–30 sn zaman aşımı, bir istasyon "Sessiz" olarak gösterilmeden önce "Şu kadar denetimden sonra onayla" 1–3 denetim.
- Üç sinyal: `mode: no-cors` ile bir `HEAD` isteği, kaynaktan (origin) bir `favicon.ico` yoklaması ve isteğe bağlı olarak (varsayılan olarak kapalı) Cloudflare DNS-over-HTTPS üzerinden DNS çözümlemesi.
- Kesinti dönemleri (başlangıç, bitiş, süre, not), "genellikle … içinde geri gelir" şeklinde gösterge niteliğinde bir tahmin, çalışma süresi hedefine karşı 30 günlük bir bütçe, bir "Sağlık" puanı.
- Bakım pencereleri (30 dk … "ben kapatana kadar"), istasyon başına çalışma kitabı (runbook) tarzı notlar, yinelenen hatırlatma, sessiz saatler, değişiklikte ses ve tarayıcı bildirimleri.
- İsteğe bağlı bir "Canary" (varsayılan olarak kapalı): kendi bağlantınızdaki bir sorunu istasyonlardaki bir sorundan ayırmak için google.com ve cloudflare.com'u denetler.
- Günlük dışa/içe aktarma (JSON), "Durum sayfasını paylaş" (statik HTML anlık görüntüsü), istasyon başına SVG rozeti, sekmeler arası eşitleme, "Siz yokken" özeti.
- "Bul" alanı: listeyi ad, URL, kategori, alt kategori veya sunucuya göre süzer (1.1.0'dan beri yaklaşık olarak ve notlar dahil), eşleşme olmadığında açık bir iletiyle.
- URL alanının altında kesin iletilerle doğrulama (boşluklar, desteklenmeyen şema, geçersiz ana makine); adres reddedilirse veya yinelenirse yazdığınız metin alanda kalır.
- Yazdırma stili: yazdırırken denetimler olmadan yalnızca istasyonlar kalır.
- Kısayollar: `/` (ekleme alanı), `F` (Bul alanı; Esc temizler), `L` (şimdi dinle), `E` (dışa aktar); Ctrl/Alt/Cmd basılıyken tetiklenmezler (Ctrl+F tarayıcıda kalır).
- **Herkese açık durum sayfası (2.0.0):** “Public status page (30 days)”, betik içermeyen, katı bir CSP'ye sahip statik bir HTML dosyası üretir: genel durum, istasyon başına 30 günlük günlük çubuklar (UTC), 30 günlük çalışma süresi ve bir olay listesi, ayrıca bir SHA-256 satırı. Seçenekler: URL'leri gizle, olay notlarını ekle (varsayılan olarak kapalı). Bir anlık görüntüdür ve kendiliğinden güncellenmez.
- **Prometheus metrikleri ve yavaşlık uyarısı (2.0.0):** “Metrics (Prometheus)” metin biçiminde bir `.prom` dosyası indirir (textfile collector ile kullanılabilir); “Slow alert”, art arda iki ölçüm sınırı aştığında ve yeniden sınırın altına döndüğünde yerel olarak uyarır (toast, ses, bildirim).
- **Uygulamada belirtilen sınırlar (2.1.0):** görünür bir panel, “Limits of in-browser monitoring”, liste boşken açık (istasyonlar oluştuktan sonra daraltılmış): izleme yalnızca sekme açıkken çalışır (kapalı sekme, kilitli telefon veya kısıtlanmış arka plan zamanlayıcıları = denetim yok); CORS yanıtı bir HTTP durumu değil, “bir şey yanıt verdi” yapar; “Sessiz” yerel bir sorun olabilir; ve önemlisi, **çalışma süresi yüzdeleri istasyonun eklendiği andan beri geçen tüm süreyi kapsar ve sekmenin kapalı olduğu süreler (zaten açık bir kesinti hariç) “çalışıyor” sayılır, bu nedenle erişilebilirliği olduğundan yüksek gösterebilir**. “Otomatik dinle” açıkken yanında kısa bir not da görünür.
- **Ses testi (2.1.0):** bir “Test sound” düğmesi, sessiz saatleri yok sayarak önce alçak sesi (“Sessiz”), ardından yüksek sesi (“Temas”) çalar. Değişiklikte ses ve bildirimler zaten vardı.
- **Çalışma süresi geçmişi (2.1.0):** her istasyonun, her UTC günü için bir çubuk (yeşil = kesinti yok, kehribar ≥ %95, kırmızı < %95, gri = izlenmedi) ve 30 günlük yüzde içeren, açılıp kapanabilen bir “Uptime history (30 days)” bölümü vardır; bu, herkese açık durum sayfasıyla aynı kesinti dönemlerinden hesaplanır. Açık/kapalı durumu yenilemeler arasında korunur.

## Yeni özellikler (1.1.0)

- **Durum raporu**: "Report (.md)" ve "Report (.csv)", istasyon tablosunu (durum, gecikme, zaman üzerinden hesaplanan 24 saat / 7 gün / 30 gün çalışma süresi, son denetim), son 30 günün olaylarını notlarıyla ve runbook notlarını dışa aktarır; "Print report" yazdırma / PDF için bir sayfa hazırlar. Rapor **IP adresi içermez**. Elektronik tablo formülü olarak yorumlanabilecek CSV alanları kesme işaretiyle etkisiz hale getirilir.
- **Hoşgörülü "Bul"**: eski birebir eşleşmeye ek olarak yaklaşık arama yapar (yazım hataları, aksanlar yok sayılır) ve runbook notlarında ile dönem notlarında da arar.
- `.fff.json` yedeği (paylaşılan modül "fff-kit", yerel, ağsız): alt bilgideki sürüme tıklandığında açılan iletişim kutusundan açılır (dışa aktarma, parolayla şifreli dışa aktarma, onaylı içe aktarma, uygulama verilerini silme). Yedek `outpost_state_v1` anahtarını içerir, dolayısıyla **çözümlenmiş IP adreslerini içerir**: özel kabul edin veya şifreli dışa aktarın.
- Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU); çeviriler otomatiktir ve ana dili konuşanlar tarafından doğrulanmamıştır.

## Kullanım kılavuzu

1. Sayfayı açın. Başlangıçta liste boştur; nasıl göründüğünü görmek için "Add 3 example stations" düğmesine basın veya "Add a station" alanına bir URL yazıp "Add station" düğmesine basın.
2. "Listen now" düğmesine basın (veya "Auto-listen" seçin). Her istasyon bir durum alır: "Temas" (bir şey yanıt verdi), "Sessiz" (yanıt yok), "Zayıf" (çelişkili sinyaller).
3. Sinyallerin açıklaması için alt bilgideki "How the listening works" bölümünü açın.
4. Yedekleme için "Export log", listeyi başka bir tarayıcıya/cihaza taşımak için "Import log" kullanın (içe aktarırken değiştirebilir veya birleştirebilirsiniz).
5. "Share status page", istediğiniz yere yükleyebileceğiniz, betik içermeyen statik bir HTML dosyası indirir.
6. DNS sinyalini veya "canary"yi etkinleştirmek için bunları denetim panelinde işaretleyin (neyin kime gönderildiği için aşağıya bakın).

## Gizlilik ve ağ

- **Yerel depolama:** `localStorage`, anahtar `outpost_state_v1` (istasyonlar, geçmiş, dönemler, notlar, ayarlar, son çözümlenen IP adresleri). Depolama engellenmişse uygulama bir uyarı gösterir ve yalnızca geçerli oturum için çalışır.
- **Hangi sitelere bağlanır:** ilk açılışta hiçbirine. İstasyon ekledikten sonra tarayıcınız her istasyona bir `HEAD` isteği ve bir de `/favicon.ico` için istek gönderir; istasyon, her ziyaretçide olduğu gibi IP adresinizi görür.
- **İsteğe bağlı, varsayılan olarak kapalı:** "DNS signal" her ana makinenin adını `cloudflare-dns.com`'a gönderir; "Canary" her denetim serisinden sonra `www.google.com` ve `www.cloudflare.com` ile iletişime geçer. Bunları etkinleştirirseniz bu üçüncü taraflar IP adresinizi ve (DNS için) izlenen ana makinelerin adlarını alır.
- Başka alan adlarından yüklenen betik, yazı tipi veya görüntü yoktur. Sayfada bir CSP ilkesi (`Content-Security-Policy`) vardır: betiğe yalnızca dosyadaki betiğin SHA-256 özetine dayanarak izin verilir (betikler için `'unsafe-inline'` yok).
- İzinler yalnızca onları işaretlediğinizde istenir: bildirimler ("Notify on change" işaretlenirken), ses (Web Audio).
- Dışa aktarılan dosya (`outpost-log-*.json`) istasyon listenizi, notlarınızı ve en son IP'leri içerir: özel kabul edin.

## Sınırlar ve uyarılar

- **"Temas" yalnızca ağ düzeyinde bir şeyin yanıt verdiği anlamına gelir.** Tarayıcıdan HTTP kodu okunamaz: bir hata sayfası (404, 500, 502) veya bir bakım sayfası da "Temas" olarak görünür. "Sessiz" ayrıca sorunun sitede değil sizin tarafınızda (ağ, VPN, engelleyici eklenti, güvenlik duvarı) olduğu anlamına da gelebilir.
- Sayfa içeriğini, TLS sertifikasını veya alan adı bitiş tarihini denetlemez.
- HTTPS üzerinden sunulan bir sayfa (GitHub Pages gibi) `http://` istasyonlarını denetleyemez (karma içerik tarayıcı tarafından engellenir): bunlar "Sessiz" değil, açıklamalı olarak "Kaydedilmedi" diye işaretlenir. HTTP istasyonları için dosyayı yerel olarak (`file://`) açın.
- İzleme yalnızca sekme açıkken çalışır; tarayıcılar etkin olmayan sekmelerde zamanlayıcıları yavaşlatır ve kilitli bir telefon denetim yapmaz. Sunucu tarafı bir izleme hizmetinin yerini tutmaz.
- Denetimleri internet üzerinden gerçek istasyonlarda test etmedim; otomatik testler simüle edilmiş bir ağ kullandı.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın. Dosyanın kendisi internet gerektirmez; denetimler ise elbette izlenen istasyonlara erişim gerektirir.

## Lisans

MIT, dosyada belirtildiği gibi; bkz. `LICENSE`.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

OUTPOST, tek dosyalı, yalnızca tarayıcıda çalışan bir erişilebilirlik izleyicisidir (sunucu yok, hesap yok, telemetri yok). Yeni bir kurulum hiçbir yerle iletişime geçmez; yalnızca sizin eklediğiniz istasyonları yoklar (HEAD no-cors isteği ve /favicon.ico). İsteğe bağlı, varsayılan olarak kapalı: Cloudflare DNS-over-HTTPS sorguları ve bir Google/Cloudflare canary. "Temas" yalnızca bir şeyin yanıt verdiği anlamına gelir; HTTP durum kodlarını okuyamaz. Durum localStorage içinde tutulur; içe aktarılan dosyalar doğrulanır. MIT lisansı.

## Geçmiş / Değişiklik günlüğü

- 2.1.0 — 2026-10-27: sınırlar paneli, ses testi, 30 günlük çalışma süresi geçmişi, durum/çevrimdışı satırları, `CHANGELOG.md`. Öncesinde: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama sahtekârlığına (clickjacking) karşı koruma

### 1.2.2 — 2026-10-22
- Adres doğrulama: kurallı olmayan IP gösterimleri (0x7f000001, 2130706433…) reddedilir; özel, geri döngü (loopback), bağlantı yerel (link-local) veya intranet adresleri yoklanmadan önce artık onay ister; aynı denetim bir günlük içe aktarılırken de çalışır.
- Yerel prompt()/confirm() kutuları, erişilebilir ve çevrilmiş iletişim kutularıyla değiştirildi (notlar, yeni kategori/alt kategori, temizleme, içe aktarma: değiştir veya birleştir).
- Bildirim ayarının yanındaki bir not, izlemenin yalnızca sekme açık kaldığı sürece çalıştığını belirtir.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

### 14 Ekim 2026 (v1.1.0)
- Durum raporu (.md, .csv, yazdırma / PDF) ve yaklaşık "Bul" (FFF.search), runbook notları ve dönem notları dahil.
- Paylaşılan modüller (core, label, bundle, search) aracılığıyla `.fff.json` yedeği; CSP ilkesi yeniden hesaplandı (betik özeti); yeni testler: `tests/fff-r8.test.mjs`.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir

### 11 Ekim 2026
- Geçersiz adresler (boşluk içeren veya geçerli bir ana makine adı olmayan, ör. "not a url !!") artık eklenmek yerine "Not a valid URL" ile reddedilir.
- İçerik `<main>` içine alındı: 0 axe ihlali (landmark, region); arka plan artık sayfa yüksekliğinin tamamını kaplıyor.
- "Bul" alanı, `F` kısayolu, URL alanının altında kesin doğrulama iletileri (reddedilirse metin alanda kalır), yazdırma stili; kısayollar artık Ctrl/Alt/Cmd kombinasyonlarını yok sayar.
- CSP: SHA-256 özetiyle `script-src`, `'unsafe-inline'` olmadan.

## İzleme kapsamı (2.2.0)

Her istasyonun “Uptime history (30 days)” bölümü artık sekmenin zamanın ne kadarında açık olduğunu da gösteriyor (yaklaşık dakikada bir kalp atışı; 5 dakikayı aşan bir boşluk yeni bir aralık başlatır) ve sekme kapalıyken yaşanan kesintilerin kaydedilmediğine dair bir uyarı veriyor. Sayım 2.2.0'ın ilk açıldığı anda başlar (geçmiş yeniden oluşturulamaz), ayrı bir `outpost_watch_v1` anahtarında saklanır (günlük dışa aktarmasının parçası değildir) ve satır en az bir saatlik veriden sonra görünür. Mevcut çalışma süresi yüzdeleri değişmedi; kapsam, bunlara ne kadar güvenilebileceğini açıklar. Yeni metnin çevirileri: RO ve EN yazılmıştır, diğerleri otomatiktir.
