# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Gjendja:** e qëndrueshme (kontrollet janë provuar vetëm në një rrjet të simuluar). **Pa internet:** aplikacioni dhe regjistri i tij punojnë pa internet; kontrolli i stacioneve kërkon internet (opsionale: Cloudflare DNS-over-HTTPS dhe Canary, të çaktivizuara si parazgjedhje).

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një postë dëgjimi për faqet tuaja: një monitor i arritshmërisë në një skedar të vetëm HTML që funksionon vetëm në shfletues.

**Aplikacioni në linjë:** https://chiuta.github.io/OUTPOST/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

OUTPOST kontrollon, nga shfletuesi juaj, nëse faqet që shtoni "përgjigjen", ruan historinë e kontrolleve dhe të ndërprerjeve dhe ju tregon një gjendje për çdo stacion ("Kontakt", "Heshtje", "I dobët"). Nuk ka server, llogari ose telemetri; lista e stacioneve dhe regjistri qëndrojnë në `localStorage` të shfletuesit tuaj. Kur hapet për herë të parë, lista është bosh (mund të shtoni tre stacione shembull me një klikim).

Ndërfaqja e aplikacionit ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU).

## Funksionet

Të verifikuara në kod dhe, kur është e mundur, në teste të automatizuara (Chromium pa ndërfaqe, rrjet i simuluar):
- Shtimi i stacioneve (URL, etiketë, kategori, nënkategori, server), grupimi sipas kategorisë ose serverit, renditja (shëndeti, vonesa, emri, së fundmi), filtri "vetëm problemet".
- "Dëgjo tani" + "Dëgjim automatik" (30 s … 30 min), afati 5–30 s, "Konfirmo pas" 1–3 kontrolle përpara se një stacion të shfaqet si "Heshtje".
- Tre sinjale: një kërkesë `HEAD` me `mode: no-cors`, një provë e `favicon.ico` nga origjina dhe, opsionalisht (e çaktivizuar si parazgjedhje), zgjidhja e DNS përmes Cloudflare DNS-over-HTTPS.
- Episodet e ndërprerjes (fillimi, mbarimi, kohëzgjatja, shënimi), një parashikim orientues "zakonisht kthehet brenda…", një buxhet 30-ditor kundrejt objektivit të disponueshmërisë, një pikëzim "Shëndeti".
- Dritare mirëmbajtjeje (30 min … "derisa ta mbyll"), shënime në stil runbook për çdo stacion, kujtesë e përsëritur, orë të qeta, tingull dhe njoftime të shfletuesit kur ka ndryshim.
- Një "Canary" opsional (i çaktivizuar si parazgjedhje): kontrollon google.com dhe cloudflare.com për të dalluar një problem të lidhjes suaj nga ai i stacioneve.
- Eksport/import i regjistrit (JSON), "Ndaj faqen e gjendjes" (pamje statike HTML), stemë SVG për çdo stacion, sinkronizim mes skedave, përmbledhja "Gjatë mungesës suaj".
- Fusha "Gjej": filtron listën sipas emrit, URL-së, kategorisë, nënkategorisë ose serverit (që nga 1.1.0 edhe përafërsisht, përfshirë në shënime), me një mesazh të qartë kur nuk ka përputhje.
- Vleftësim me mesazhe të sakta nën fushën URL (hapësira, skemë e pambështetur, host i pavlefshëm); ajo që keni shkruar mbetet në fushë nëse adresa refuzohet ose dublikohet.
- Stil printimi: gjatë printimit mbeten vetëm stacionet, pa kontrollet.
- Shkurtore: `/` (fusha e shtimit), `F` (fusha "Gjej"; Esc e pastron), `L` (dëgjo tani), `E` (eksporto); nuk aktivizohen kur shtypen Ctrl/Alt/Cmd (Ctrl+F mbetet i shfletuesit).
- **Faqe publike e gjendjes (2.0.0):** "Faqe publike e gjendjes (30 ditë)" gjeneron një skedar HTML statik, pa skripte, me CSP të rreptë: gjendja e përgjithshme, shirita ditorë 30-ditorë për çdo stacion (UTC), disponueshmëria 30-ditore dhe një listë incidentesh, plus një rresht SHA-256. Opsione: fshih URL-të, përfshi shënimet e incidenteve (të çaktivizuara si parazgjedhje). Është një pamje e çastit dhe nuk përditësohet vetë.
- **Metrika Prometheus dhe alarm për ngadalësi (2.0.0):** "Metrika (Prometheus)" shkarkon një skedar `.prom` në format teksti (i përdorshëm me textfile collector); "Alarmi për ngadalësi" paralajmëron lokalisht (toast, tingull, njoftim) pas dy leximeve të njëpasnjëshme mbi kufi dhe kur kthehet nën të.
- **Kufijtë e deklaruar në aplikacion (2.1.0):** një panel i dukshëm, "Kufijtë e monitorimit në shfletues", i hapur ndërsa lista është bosh (i palosur sapo ekzistojnë stacione): monitorimi punon vetëm kur skeda është e hapur (skedë e mbyllur, telefon i kyçur ose kohëmatës të ngadalësuar në sfond = pa kontrolle); CORS e bën përgjigjen "diçka u përgjigj", jo një status HTTP; "Heshtje" mund të jetë problem lokal; dhe, çka është e rëndësishme, **përqindjet e disponueshmërisë mbulojnë gjithë kohën që nga shtimi i stacionit, dhe periudhat me skedën e mbyllur llogariten si "në punë" (përveç një ndërprerjeje tashmë të hapur), kështu që mund ta tepërzmadhojnë disponueshmërinë**. Një shënim i shkurtër shfaqet edhe pranë "Dëgjim automatik" kur ai është i aktivizuar.
- **Prova e tingullit (2.1.0):** një buton "Provo tingullin" luan tonin e ulët ("Heshtje") e pastaj tonin e lartë ("Kontakt"), duke shpërfillur orët e qeta. Tingulli dhe njoftimet kur ka ndryshim ekzistonin tashmë.
- **Historiku i disponueshmërisë (2.1.0):** çdo stacion ka një "Historik disponueshmërie (30 ditë)" të palosshëm me një shirit për çdo ditë UTC (jeshile = pa ndërprerje, qelibar ≥ 95%, e kuqe < 95%, gri = e pamonitoruar) dhe përqindjen 30-ditore, të llogaritur nga të njëjtat episode ndërprerjesh si faqja publike e gjendjes. Gjendja e hapur/mbyllur ruhet pas rifreskimeve.

## Funksione të reja (1.1.0)

- **Raport gjendjeje**: "Raport (.md)" dhe "Raport (.csv)" eksportojnë tabelën e stacioneve (gjendja, vonesa, disponueshmëria për 24 orë / 7 ditë / 30 ditë e llogaritur mbi kohën, kontrolli i fundit), incidentet e 30 ditëve të fundit me shënimet e tyre dhe shënimet runbook; "Printo raportin" përgatit një fletë për printim / PDF. Raporti **nuk përmban adresa IP**. Fushat CSV që mund të interpretohen si formula tabelash neutralizohen me një apostrof.
- **"Gjej" tolerant**: përveç përputhjes së vjetër fjalë për fjalë, kërkon përafërsisht (gabime shkrimi, diakritikët shpërfillen) dhe edhe në shënimet runbook dhe në shënimet e episodeve.
- Kopje rezervë `.fff.json` (moduli i përbashkët "fff-kit", lokal, pa rrjet): hapet nga dialogu që shfaqet kur klikohet versioni në fund të faqes (eksport, eksport i enkriptuar me fjalëkalim, import me konfirmim, fshirje e të dhënave të aplikacionit). Kopja rezervë përfshin çelësin `outpost_state_v1`, kështu që **përfshin adresat IP të zgjidhura**: trajtojeni si private ose eksportojeni të enkriptuar.
- Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU); përkthimet janë automatike dhe nuk janë verifikuar nga folës amtarë.

## Udhëzues përdorimi

1. Hapni faqen. Në fillim lista është bosh; shtypni "Shto 3 stacione shembull" për të parë si duket, ose shkruani një URL te "Shto një stacion" dhe shtypni "Shto stacionin".
2. Shtypni "Dëgjo tani" (ose zgjidhni "Dëgjim automatik"). Çdo stacion merr një gjendje: "Kontakt" (diçka u përgjigj), "Heshtje" (pa përgjigje), "I dobët" (sinjale kontradiktore).
3. Hapni "Si funksionon dëgjimi" në fund të faqes për një shpjegim të sinjaleve.
4. Përdorni "Eksporto regjistrin" për kopje rezervë dhe "Importo regjistrin" për të lëvizur listën në një shfletues/pajisje tjetër (gjatë importit mund ta zëvendësoni ose ta bashkoni).
5. "Ndaj faqen e gjendjes" shkarkon një skedar HTML statik, pa skript, që mund ta ngarkoni kudo.
6. Për të aktivizuar sinjalin DNS ose "canary", shënojini në panelin e kontrollit (shihni më poshtë çfarë dërgohet dhe te kush).

## Privatësia dhe rrjeti

- **Ruajtja lokale:** `localStorage`, çelësi `outpost_state_v1` (stacionet, historiku, episodet, shënimet, cilësimet, adresat e fundit IP të zgjidhura). Nëse ruajtja është e bllokuar, aplikacioni shfaq një paralajmërim dhe punon vetëm për sesionin aktual.
- **Me cilat faqe lidhet:** kur hapet për herë të parë, me asnjë. Pasi të shtoni stacione, shfletuesi juaj i dërgon çdo stacioni një kërkesë `HEAD` dhe një për `/favicon.ico`; stacioni e sheh adresën tuaj IP, si çdo vizitor.
- **Opsionale, të çaktivizuara si parazgjedhje:** "Sinjali DNS" dërgon emrin e çdo hosti te `cloudflare-dns.com`; "Canary" kontakton `www.google.com` dhe `www.cloudflare.com` pas çdo serie kontrollesh. Nëse i aktivizoni, ato palë të treta marrin adresën tuaj IP dhe (për DNS) emrat e hosteve të monitoruar.
- Nuk ngarkohen skripte, shkronja ose imazhe nga domene të tjera. Faqja ka një politikë CSP (`Content-Security-Policy`): skripti lejohet vetëm mbi bazën e hashit SHA-256 të skriptit në skedar (pa `'unsafe-inline'` për skriptet).
- Lejet kërkohen vetëm kur i shënoni: njoftimet (kur shënoni "Njofto kur ka ndryshim"), tingulli (Web Audio).
- Skedari i eksportuar (`outpost-log-*.json`) përmban listën tuaj të stacioneve, shënimet dhe IP-të e fundit: trajtojeni si privat.

## Kufizime dhe paralajmërime

- **"Kontakt" do të thotë vetëm se diçka u përgjigj në nivel rrjeti.** Nga shfletuesi kodi HTTP nuk mund të lexohet: një faqe gabimi (404, 500, 502) ose një faqe mirëmbajtjeje shfaqet prapë si "Kontakt". "Heshtje" mund të nënkuptojë edhe që problemi është nga ana juaj (rrjeti, VPN, zgjerim që bllokon, firewall), jo i faqes.
- Nuk kontrollon përmbajtjen e faqes, certifikatën TLS ose skadimin e domenit.
- Një faqe e shërbyer me HTTPS (si GitHub Pages) nuk mund të kontrollojë stacione `http://` (përmbajtje e përzier e bllokuar nga shfletuesi): ato shënohen "Pa regjistrim" me një shpjegim, jo "Heshtje". Hapeni skedarin lokalisht (`file://`) për stacionet HTTP.
- Monitorimi punon vetëm kur skeda është e hapur; shfletuesit ngadalësojnë kohëmatësit në skedat joaktive, dhe një telefon i kyçur nuk kontrollon. Nuk zëvendëson një shërbim monitorimi nga ana e serverit.
- Nuk i kam provuar kontrollet në stacione reale përmes internetit; testet e automatizuara përdorën një rrjet të simuluar.

## Ekzekutimi lokal / pa internet

Shkarkoni `index.html` dhe hapeni në shfletues. Vetë skedari nuk ka nevojë për internet; kontrollet, natyrisht, kanë nevojë për akses te stacionet e monitoruara.

## Licenca

MIT, siç deklarohet në skedar; shihni `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

OUTPOST është një monitor arritshmërie në një skedar të vetëm, vetëm në shfletues (pa server, pa llogari, pa telemetri). Një instalim i ri nuk kontakton asgjë; teston vetëm stacionet që shtoni (kërkesë HEAD no-cors plus /favicon.ico). Opsionale, të çaktivizuara si parazgjedhje: kërkime Cloudflare DNS-over-HTTPS dhe një canary Google/Cloudflare. "Kontakt" do të thotë vetëm se diçka u përgjigj; nuk mund të lexojë kodet e statusit HTTP. Gjendja ruhet në localStorage; skedarët e importuar vleftësohen. Licenca MIT.

## Historiku / Ditari i ndryshimeve

- 2.1.0 — 2026-10-27: paneli i kufijve, prova e tingullit, historiku 30-ditor i disponueshmërisë, rreshta gjendjeje/pa internet, `CHANGELOG.md`. Më parë: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: objektiva prekjeje dhe madhësi minimale teksti; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.2 — 2026-10-22
- Vleftësimi i adresave: shënimet jokanonike të IP-ve (0x7f000001, 2130706433…) refuzohen, dhe adresat private, loopback, link-local ose të intranetit tani kërkojnë konfirmim përpara se të provohen; i njëjti kontroll kryhet kur importohet një regjistër.
- Kutitë e brendshme prompt()/confirm() u zëvendësuan me dialogë të aksesueshëm e të përkthyer (shënime, kategori/nënkategori e re, pastrim, import: zëvendëso ose bashko).
- Një shënim pranë cilësimit të njoftimeve thotë se monitorimi punon vetëm ndërsa skeda mbetet e hapur.
- Celular: pa tekst nën 12 px dhe objektiva prekjeje prej të paktën 24 px (WCAG 2.5.8).

### 14 tetor 2026 (v1.1.0)
- Raport gjendjeje (.md, .csv, printim / PDF) dhe "Gjej" i përafërt (FFF.search), përfshirë në shënimet runbook dhe në shënimet e episodeve.
- Kopje rezervë `.fff.json` përmes moduleve të përbashkëta (core, label, bundle, search); politika CSP u rillogarit (hashi i skriptit); teste të reja: `tests/fff-r8.test.mjs`.

### 12 tetor 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion

### 11 tetor 2026
- Adresat e pavlefshme (me hapësira ose pa emër hosti të vlefshëm, p.sh. "not a url !!") tani refuzohen me "URL i pavlefshëm" në vend që të shtohen.
- Përmbajtja është mbështjellë në `<main>`: 0 shkelje axe (landmark, region); sfondi tani mbulon gjithë lartësinë e faqes.
- Fusha "Gjej", shkurtorja `F`, mesazhe të sakta vleftësimi nën fushën URL (teksti mbetet në fushë kur refuzohet), stil printimi; shkurtoret tani shpërfillin kombinimet me Ctrl/Alt/Cmd.
- CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`.

## Mbulimi i monitorimit (2.2.0)

"Historiku i disponueshmërisë (30 ditë)" i çdo stacioni tani tregon edhe sa nga koha ka qenë e hapur skeda (një puls afërsisht çdo minutë; një hendek mbi 5 minuta nis një interval të ri), me një paralajmërim se ndërprerjet kur skeda është e mbyllur nuk regjistrohen. Numërimi fillon herën e parë që hapet 2.2.0 (e kaluara nuk mund të rindërtohet), ruhet në një çelës të veçantë `outpost_watch_v1` (nuk është pjesë e eksportit të regjistrit), dhe rreshti shfaqet pas të paktën një ore të dhënash. Përqindjet ekzistuese të disponueshmërisë nuk ndryshojnë; mbulimi shpjegon se sa mund t'u besohet. Përkthimet e tekstit të ri: RO dhe EN të shkruara, të tjerat automatike.
