# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit (teşkerüvler yalnızca taklit etilgen bir ağda sınalğan). **Oflayn:** ilâve ve onıñ jurnalı oflayn çalışa; stantsiyalarnı teşkerüv içün internet kerek (ihtiyariy: Cloudflare DNS-over-HTTPS ve Canary, kendiliginden ögünip).

Yüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Saytlarıñız içün bir dinlev postı: yalnızca brauzerde çalışqan, bir HTML cildinden ibaret ulaşılabilirlik közetüvçisi.

**Canlı ilâve:** https://chiuta.github.io/OUTPOST/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

OUTPOST, ekleñiz saytlarnıñ "cevap berip bermegenini" brauzeriñizden teşkerir, teşkerüvlerniñ ve üzülişlerniñ tarihını saqlay ve her stantsiya içün size bir vaziyet ("Temas", "Sessiz", "Zayıf") kösterir. Server, esap yaki telemetriya yoq; stantsiyalar cedveli ve jurnal brauzeriñizniñ `localStorage` yerinde qala. İlk açılışta cedvel boştır (bir basuv ile üç ürnek stantsiya ekley bilesiñiz).

İlâvenıñ yüzü 8 tillidir (RO, EN, FR, IT, ES, PT, DE, HU).

## İmkânlar

Kodda ve, mümkün olğanda, avtomatik sınavlarda (başsız Chromium, taklit etilgen ağ) tasdıqlanğan:
- Stantsiyalar ekleme (URL, etiket, kategoriya, altkategoriya, server), kategoriya yaki server boyunca topqa ayırma, tizüv (sağlam, keçikme, at, yañı), "yalnızca meselelerni" süzgiç.
- "Tıñla" + "Avto-tıñla" (30 san … 30 daq), 5–30 san vaqıt tamamlanışı, stantsiya "Sessiz" dep kösterilgenge qadar "Şu qadar teşkerüvden soñ tasdıqla" 1–3 teşkerüv.
- Üç işaret: `mode: no-cors` ile bir `HEAD` talabı, kökenden (origin) bir `favicon.ico` yoqlaması ve ihtiyariy ("kendiliginden ögünip") Cloudflare DNS-over-HTTPS vastasınen DNS çezilüvi.
- Üzülüv devirleri (başlanğıç, soñ, devamlılıq, not), "adetince ... içinde qaytır" tarzında köstergiç bir tahmin, işleme maqsadına qarşı 30 künlük bir büdcet, bir "Sağlıq" balı.
- Hızmet pencereleri (30 daq … "men yapqanğa qadar"), her stantsiya içün runbook tarzında notlar, tekrarlanğan hatırlatma, sessiz saatler, deñişikte ses ve brauzer bildirimleri.
- İhtiyariy bir "Canary" (kendiliginden ögünip): öz bağlantıñızdaki meseleni stantsiyalardaki meseleden ayırmaq içün google.com ve cloudflare.com'nı teşkerir.
- Jurnalnı ihraç/ithal etüv (JSON), "Vaziyet saifesini bölüş" (statik HTML kökü), her stantsiya içün SVG nişanı, sekmeler arasında eşleştirme, "Siz yoq ekende" hulâsası.
- "Tap" alanı: cedvelni at, URL, kategoriya, altkategoriya yaki server boyunca süzer (1.1.0 versiyasından berli yaqınlaştırılğan şekilde, notlar dahil), kelişme olmağanda açıq bir haber ile.
- URL alanınıñ altında aniq haberlerle tasdıqlav (boşluqlar, desteklenmegen şema, yañlış host); adres ret etilse yaki tekrarlansa yazğanıñız alanda qala.
- Basıp çıqarma üslübi: basıp çıqarğanda yalnızca stantsiyalar qala, idare tuğmeleri olmadan.
- Qısqa yollar: `/` (ekleme alanı), `F` (Tap alanı; Esc silir), `L` (şimdi tıñla), `E` (ihraç et); Ctrl/Alt/Cmd basılğanda çalışmaylar (Ctrl+F brauzerniñ olıp qala).
- **Umumiy vaziyet saifesi (2.0.0):** “Public status page (30 days)” skriptsiz, qatiy CSP ile statik HTML cildi yaratır: umumiy vaziyet, her stantsiya içün 30 künlük kündelik sızıqlar (UTC), 30 künlük işlev müddeti ve vaqıya cedveli, ayrıca bir SHA-256 satırı. Variantlar: URL'lerni gizle, vaqıya notlarını qoş (kendiliginden ögünip). Bu bir köküdir ve özü yañarmay.
- **Prometheus metrikaları ve yavaş-alarm (2.0.0):** “Metrics (Prometheus)” metin formatında bir `.prom` cildini endirir (textfile collector ile qullanılabilir); “Slow alert” üst-üste eki ölçüm sıñırdan aşqanda ve tekrar onıñ altına qayttığında yerli olaraq haber bere (toast, ses, bildirim).
- **İlâvede aytılğan sıñırlar (2.1.0):** körünüvli bir panel, “Limits of in-browser monitoring”, cedvel boş ekende açıq (stantsiyalar peyda olğanda büklengen): közetüv yalnızca sekme açıq ekende çalışa (yapıq sekme, qulflanğan telefon yaki yavaşlatılğan arqa plan sayğıçları = teşkerüv yoq); CORS cevapnı HTTP vaziyeti değil, “bir şey cevap berdi” yapa; “Sessiz” yerli bir mesele ola bilir; ve ehemiyetli olaraq, **işleme müddeti yüzdeleri stantsiya ekleñgenden berli bütün vaqıtnı qaplay ve sekmeniñ yapıq olğan devirleri (evelden açıq üzülüvden maada) “işleyip tura” sayıla, bunıñ içün ulaşılabilirlikni olğanından yuqarı kösterip bilir**. “Avto-tıñla” açıq ekende yanında qısqa bir not da peyda ola.
- **Ses sınavı (2.1.0):** bir “Test sound” tuğmesi sessiz saatlerge itibar etmey, evel alçaq sesni (“Sessiz”), soñra yuqarı sesni (“Temas”) çala. Deñişikte ses ve bildirimler evelden bar edi.
- **İşleme müddeti tarihı (2.1.0):** her stantsiyanıñ, her UTC küni içün bir sızıq (yeşil = üzülüv yoq, kehrubar ≥ %95, qırmızı < %95, kül rengi = közetilmedi) ve 30 künlük yüzde ile açılıp-yapılğan “Uptime history (30 days)” bölümi bar; bu umumiy vaziyet saifesindeki ile aynı üzülüv devirlerinden esaplana. Açıq/yapıq vaziyeti yañartmalar arasında saqlana.

## Yañı imkânlar (1.1.0)

- **Vaziyet raporı**: "Report (.md)" ve "Report (.csv)" stantsiyalar cedvelini (vaziyet, keçikme, vaqıt boyunca esaplanğan 24 saat / 7 kün / 30 kün işleme müddeti, soñki teşkerüv), soñki 30 künniñ vaqıyalarını notları ile ve runbook notlarını ihraç eter; "Print report" basıp çıqarma / PDF içün bir saife azırlay. Rapor **IP adreslerini ihtiva etmey**. Elektron cedvel formulası dep añlaşıla bilgen CSV alanları apostrof ile zararsızlaştırıla.
- **Müsamahalı "Tap"**: eski sözmesöz kelişmege ilâveten yaqınlaştırılğan şekilde de qıdıra (yazım yañlışları, diakritikalar itibarğa alınmay) ve runbook notlarında ve devir notlarında da qıdıra.
- `.fff.json` yedegi (ortaq modül "fff-kit", yerli, ağsız): altlıqtaki versiyağa basqanda çıqqan diyalogdan açıla (ihraç, parol ile şifrelengen ihraç, tasdıq ile ithal, ilâve malümatını silüv). Yedekte `outpost_state_v1` açarı bar, onıñ içün **çezilgen IP adreslerini de ihtiva eter**: onı hususiy sayıñız yaki şifrelenip ihraç etiñiz.
- Yüz 8 tillidir (RO, EN, FR, IT, ES, PT, DE, HU); tercimeler avtomatiktir ve ana tilini bilgenler tarafından tasdıqlanmağan.

## Qullanıcı rehberi

1. Saifeni açıñız. Başta cedvel boştır; qanday körüngenini körmek içün "Add 3 example stations" tuğmesine basıñız yaki "Add a station" alanına URL yazıp "Add station" tuğmesine basıñız.
2. "Listen now" tuğmesine basıñız (yaki "Auto-listen" tanlañız). Her stantsiya bir vaziyet ala: "Temas" (bir şey cevap berdi), "Sessiz" (cevap yoq), "Zayıf" (qarşılıqlı işaretler).
3. İşaretlerniñ izahı içün altlıqtaki "How the listening works" bölümini açıñız.
4. Yedek içün "Export log", cedvelni başqa brauzerge/cihazğa köçürmek içün "Import log" qullanıñız (ithal etkende deñiştire yaki birleştire bilesiñiz).
5. "Share status page" qayerge isteseñiz yükley bilgen, skriptsiz statik HTML cildini endirir.
6. DNS işaretini yaki "canary"ni açmaq içün olarnı idare panelinde işaretleñiz (nenıñ kimge yiberilgenini aşağıda körüñiz).

## Hususiylik ve ağ

- **Yerli saqlav:** `localStorage`, açar `outpost_state_v1` (stantsiyalar, tarih, devirler, notlar, ayarlar, soñki çezilgen IP adresleri). Saqlav bloklanğan olsa, ilâve bir ihtar kösterir ve yalnızca cari seans içün çalışa.
- **Qaysı saytlarğa bağlana:** ilk açılışta hiç birine. Stantsiyalar eklegenden soñ brauzeriñiz her stantsiyağa bir `HEAD` talabı ve bir de `/favicon.ico` içün talap yibere; stantsiya, her ziyaretçide olğanı kibi, IP adresiñizni kör.
- **İhtiyariy, kendiliginden ögünip:** "DNS signal" her hostnıñ adını `cloudflare-dns.com`ğa yibere; "Canary" her teşkerüv serisinden soñ `www.google.com` ve `www.cloudflare.com` ile bağlana. Olarnı açsañız, bu üçünci taraflar IP adresiñizni ve (DNS içün) közetilgen hostlarnıñ adlarını alalar.
- Başqa domenlerden yüklengen skript, şrift yaki resim yoq. Saifede bir CSP siyaseti (`Content-Security-Policy`) bar: skriptke yalnızca cildeki skriptniñ SHA-256 hash'ına tayanıp izin berile (skriptler içün `'unsafe-inline'` yoq).
- İzinler yalnızca olarnı işaretlegende soralır: bildirimler ("Notify on change" işaretlengende), ses (Web Audio).
- İhraç etilgen cilt (`outpost-log-*.json`) stantsiyalar cedveliñizni, notlarıñıznı ve soñki IP'lerni ihtiva eter: onı hususiy sayıñız.

## Sıñırlar ve ihtarlar

- **"Temas" yalnızca ağ seviyesinde bir şeyniñ cevap bergenini añlata.** Brauzerden HTTP kodu oqula olmay: hata saifesi (404, 500, 502) yaki hızmet saifesi de "Temas" dep körüne. "Sessiz" ayrıca meselenıñ saytta değil, sizde (ağ, VPN, bloklayıcı qoşma, ateş duvarı) olğanını da añlata bilir.
- Saife mazmunını, TLS şahadetnamesini yaki domen müddetiniñ bitüvini teşkermey.
- HTTPS üzerinden berilgen saife (GitHub Pages kibi) `http://` stantsiyalarını teşkere olmay (qarışıq mazmun brauzer tarafından bloklana): olar "Sessiz" değil, izah ile "Qaydedilmegen" dep işaretlene. HTTP stantsiyaları içün cildni yerli olaraq (`file://`) açıñız.
- Közetüv yalnızca sekme açıq ekende çalışa; brauzerler faal olmağan sekmelerde sayğıçlarnı yavaşlatalar ve qulflanğan telefon teşkermey. Server tarafı közetüv hızmetiniñ yerini tutmay.
- Teşkerüvlerni real stantsiyalarda internet üzerinden sınamadım; avtomatik sınavlarda taklit etilgen ağ qullanıldı.

## Yerli olaraq / oflayn çalıştırma

`index.html` cildini endiriñiz ve brauzerde açıñız. Cildniñ özü internet talap etmey; teşkerüvler ise, elbette, közetilgen stantsiyalarğa kirüv talap eter.

## Lisenziya

MIT, cildde ayttırılğanı kibi; `LICENSE` körüñiz.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, aloqa: alexio@trom.tf

## Hulâsa

OUTPOST — bir cildli, yalnızca brauzerde çalışqan ulaşılabilirlik közetüvçisidir (server yoq, esap yoq, telemetriya yoq). Yañı qurulış hiç bir yerge bağlanmay; yalnızca sizniñ eklegen stantsiyalarıñıznı yoqlay (HEAD no-cors talabı ve /favicon.ico). İhtiyariy, kendiliginden ögünip: Cloudflare DNS-over-HTTPS soraları ve Google/Cloudflare canary. "Temas" yalnızca bir şeyniñ cevap bergenini añlata; HTTP vaziyet kodlarını oqıy olmay. Vaziyet localStorage'de saqlana; ithal etilgen cilt'ler tasdıqlana. MIT lisenziyası.

## Tarih / Deñişiklikler jurnalı

- 2.1.0 — 2026-10-27: sıñırlar paneli, ses sınavı, 30 künlük işleme müddeti tarihı, vaziyet/oflayn satırları, `CHANGELOG.md`. Evelki: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tekkenüv nişanları ve eñ kiçik metin ölçüsi; tekkenüv nişanları ve metin ölçüsi tüzetildi.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrar, clickjacking'ge qarşı qorçalav

### 1.2.2 — 2026-10-22
- Adres tasdıqlavı: kanonik olmağan IP yazılışları (0x7f000001, 2130706433…) ret etile, hususiy, loopback, link-local yaki intranet adresleri yoqlanmazdan evel endi tasdıq sora; aynı teşkerüv jurnal ithal etkende de çalışa.
- Yerli prompt()/confirm() qutuları ulaşılabilir ve tercime etilgen diyaloglarğa deñiştirildi (notlar, yañı kategoriya/altkategoriya, temizlev, ithal: deñiştir yaki birleştir).
- Bildirim ayarınıñ yanındaki not, közetüvniñ yalnızca sekme açıq qalğanda çalışqanını añlata.
- Mobil: 12 px'ten kiçik metin yoq ve tekkenüv nişanları eñ az 24 px (WCAG 2.5.8).

### 14 Ekim 2026 (v1.1.0)
- Vaziyet raporı (.md, .csv, basıp çıqarma / PDF) ve yaqınlaştırılğan "Tap" (FFF.search), runbook notları ve devir notları dahil.
- Ortaq modüller (core, label, bundle, search) vastasınen `.fff.json` yedegi; CSP siyaseti qaytadan esaplandı (skript hash'ı); yañı sınavlar: `tests/fff-r8.test.mjs`.

### 12 Ekim 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilâvede kösterile

### 11 Ekim 2026
- Yañlış adresler (boşluqlı yaki yaraqlı host adı olmağan, meselâ "not a url !!") endi eklenmek yerine "Not a valid URL" ile ret etile.
- Mazmun `<main>` içine alındı: 0 axe qaidesizligi (landmark, region); arqa fon endi saife yüksekliginiñ cümlesini qaplay.
- "Tap" alanı, `F` qısqa yolı, URL alanınıñ altında aniq tasdıqlav haberleri (ret etilse metin alanda qala), basıp çıqarma üslübi; qısqa yollar endi Ctrl/Alt/Cmd birleşmelerine itibar etmey.
- CSP: SHA-256 hash ile `script-src`, `'unsafe-inline'` olmadan.

## Közetüv qaplavı (2.2.0)

Her stantsiyanıñ “Uptime history (30 days)” bölümi endi sekmeniñ vaqıtnıñ ne qadarında açıq olğanını da köstere (taqriben her daqıqada bir yürek urışı; 5 daqıqadan ziyade ara yañı bir aralıq başlata) ve sekme yapıq ekende bolğan üzülüvlerniñ yazılmağanı aqqında ihtar bere. Sayuv 2.2.0 ilk açılğan anda başlana (keçmiş tiklenip olmay), ayrı `outpost_watch_v1` açarında saqlana (jurnal ihracınıñ parçası değil) ve satır eñ az bir saatlik malümattan soñ peyda ola. Bar olğan işleme müddeti yüzdeleri deñişmedi; qaplav olarğa ne qadar ışanılıp olğanını izah eter. Yañı metinniñ tercimeleri: RO ve EN yazılğan, qalğanları avtomatik.
