# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ultimo nevipe:** 2026-11-22

**Stari:** stabilno (e kontrolle sas probime numa pe jekh simulime rețea). **Offline:** e aplikacia thaj lakro jurnalo kerena buti offline; te dikhes e statsiji trebul internet (opcional: Cloudflare DNS-over-HTTPS thaj e Canary, na si phandle sar standard).

Qhib e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh post de ascultare le saiturenge: jekh monitoro le ajukerimasko pe jekh HTML file so kerel buti numa ando browser.

**Aplikacia live:** https://chiuta.github.io/OUTPOST/

![Screenshot](screenshot.en.png)

## So si

OUTPOST dikhel, andar o browseri, te e saitura save tu thovesa "phenen", rakhel e istorie e kontrollenqiri thaj e xasarimenqiri thaj sikavel tut jekh stari pe sa-jekh statsia ("Kontakto", "Shukar", "Slabo"). Nai server, kont ni telemetria; e lista le statsienqiri thaj o jurnalo ačhon ando `localStorage` le browserosko. Kana putres ande ptheni data e lista si zuri (tu šaj thos trin statsii sar misal jekhe klikosa).

E interface la aplikaciakiri si pe 8 qhiba (RO, EN, FR, IT, ES, PT, DE, HU).

## Funkcii

Verificime ando kodo thaj, kai si šajipe, ande automatizime testuri (headless Chromium, simulime rețea):
- Thoibe le statsienqiro (URL, etiketa, kategoria, podkategoria, server), grupisaripe pe kategoria vaj pe server, sortiripe (sasto-pe, latenca, anav, nevipe), filtro "numa problemi".
- "Ašun akana" + "Auto-ašunipe" (30 s … 30 min), timeout 5–30 s, "Cinsaripe pala" 1–3 kontrolle angleder sar jekh statsia te sikavel pe sar "Shukar".
- Trin semnali: jekh rodipe `HEAD` le `mode: no-cors`, jekh probo `favicon.ico` andar o origin thaj, opcional (na si phandlo sar standard), DNS rezolvaripe prekal Cloudflare DNS-over-HTTPS.
- Episodi e xasarimenqe (start, agor, doripe, nota), jekh anglepenipe sar indikacia "kana ladžal te irisarel pe ande…", jekh buxeto pe 30 đive keraldo le uptime-eskere tintiha, jekh skori "Sastipe".
- Maintenance prozurea (30 min … "dži kana phandav les"), notiti sar runbook pe sa-jekh statsia, pale-pale hatirkeripe, ore chindo, zor thaj browser-eskere sikavimata pe lugipe.
- Jekh opcional "Canary" (na si phandlo sar standard): kontrolil google.com thaj cloudflare.com te dikhel te si problema la tiri rețeaki vaj le statsiengiri.
- Export/import le jurnaloske (JSON), "Kherav status-paji" (statiko HTML snapshot), SVG badge pe sa-jekh statsia, sinkronizacia maškar e tabs, rezumato "Sar sas tu avri".
- O polje "Rod": filtril e lista pala anav, URL, kategoria, podkategoria vaj server (dži ki 1.1.0 vi apromativ, vi ande notiti), jekha sikado lav kana nai ni jekh rezultato.
- Validacia le preciza lavenca tele e URL polje (spaci, schema so na si sprijinime, nasul host); so ghiles ačhol ando polje te e adresa si odbime vaj dublime.
- Print stilo: kana printis, ačhon numa e statsii, bi e komande.
- Shortcuts: `/` (o polje te thos), `F` (o polje Rod; Esc phutrel les), `L` (ašun akana), `E` (export); na si aktivime kana si ačhardo Ctrl/Alt/Cmd (Ctrl+F ačhol le browser-eskoro).
- **Publiko status-paji (2.0.0):** “Public status page (30 days)” kerel jekh statiko HTML file bi skripti, jekha strikta CSP: generalo stari, pe sa-jekh statsia dilinge 30-đivengere bari (UTC), 30-đivengero uptime thaj jekh lista le incidentenqiri, thaj jekh SHA-256 rig. Opcii: garav e URL-ura, thav e notiti le incidentenqiri (na si phandle sar standard). Si jekh snapshot thaj na nevisarel pe korkoro.
- **Prometheus metrici thaj slabo alerta (2.0.0):** “Metrics (Prometheus)” čhingerel jekh `.prom` file ando tekst formato (šaj te xasnaren les e textfile collector); “Slow alert” zumavel lokalo (toast, zor, sikavipe) pala duj ine pale-pale cititime pe opre e limita thaj kana irisarel tele la.
- **Limiti phende ande aplikacia (2.1.0):** jekh dikhlo panelo, “Limits of in-browser monitoring”, putardo ko dar e lista si zuri (phandlo kana si statsii): o monitoringo kerel buti numa ko dar o tab si putardo (phandlo tab, phandlo telefono vaj spomalime timerea pe palal = ni jekh kontrolo); CORS kerel o dzhanipe “calo kuja zumavel”, na jekh HTTP stari; “Shukar” šaj te avel lokalo problema; thaj, importantno, **e uptime procentea astarel sa o vaxt katar kana e statsia sas thodi, thaj o vaxt kana o tab sas phandlo ginavel pe sar “opre” (ćhude jekh xasarimo ja putardo)**, so ašai šaj te bararel e dostupnosto. Jekh cini nota avel vi paše lo “Auto-ašunipe” kana si aktivo.
- **Zoro-test (2.1.0):** jekh buton “Test sound” bajavel o tele sumno (“Shukar”) thaj palal o opre sumno (“Kontakto”), bi te dikhel e ore chinde. Zor thaj sikavimata pe lugipe sas dži akana.
- **Uptime istoria (2.1.0):** sa-jekh statsia si les jekh phandlo-phutrimo “Uptime history (30 days)” jekha bari pe sa-jekh UTC đes (zeleno = ni jekh xasarimo, amber ≥ 95%, lolo < 95%, sivo = na si monitorime) thaj o 30-đivengero procento, ginime andar e isti episodi e xasarimenqe sar e publiko status-paji. O stari putardo/phandlo ačhol pala e refresh.

## Nevipe (1.1.0)

- **Status-raporto**: "Report (.md)" thaj "Report (.csv)" exportinen e tabela le statsienqiri (stari, latenca, uptime pe 24 sa / 7 đive / 30 đive ginime pe vaxt, ultimo kontrolo), e incidenti le ultime 30 đivengere ola notitenca, thaj e runbook notiti; "Print report" kerel jekh paji pe printiripe / PDF. O raporto **na si les IP adrese**. CSV poliji save šaj te avel xarnime sar formule ande spreadsheet si neutralizime jekha apostrofosa.
- **Tolerantno "Rod"**: pe lângă o purano literalo rodipe, rodel vi apromativ (greši, diakritici na dikhen pe), vi ande runbook notiti thaj ande episod notiti.
- `.fff.json` backup (o ekhetano modulo "fff-kit", lokalo, bi rețea): putardo andar o dialogo so ikljol kana klikines pe e versia ando footer (export, export enkriptime e parolasa, import e cinsaripeha, našavipe le dilinge le aplikaciakere). O backup si les e čavi `outpost_state_v1`, ašai **si les e rezolvime IP adrese**: dikh les sar privato vaj exporti les enkriptimo.
- E interface si pe 8 qhiba (RO, EN, FR, IT, ES, PT, DE, HU); e eviravimata si automatike thaj na si verificime katar nativi vorbitora.

## Ghid le xasnitorenqe

1. Putar e paji. Ande ptheni e lista si zuri; dab "Add 3 example stations" te dikhes sar dikhel, vaj čhiv jekh URL ando "Add a station" thaj dab "Add station".
2. Dab "Listen now" (vaj alo "Auto-listen"). Sa-jekh statsia lel jekh stari: "Kontakto" (calo kuja phenda), "Shukar" (ni jekh gendipe), "Slabo" (signalea so na si jekhe).
3. Putar "How the listening works" ando footer te dikhes sar si e semnalea.
4. Xasnai "Export log" sar backup thaj "Import log" te lei e lista pe aver browseri/aparato (kana importis šaj te laves pe o purano vaj te ekhetanes).
5. "Share status page" čhingerel jekh statiko HTML file, bi skripti, so šaj te čhives kai kamel.
6. Te aktivis o DNS semnalo vaj e "canary", markin len ando kontrolo panelo (dikh tele so bičhalel pe thaj kase).

## Privatnost thaj rețea

- **Lokalo thaipe:** `localStorage`, čavi `outpost_state_v1` (statsii, istoria, episodi, notiti, setingi, e ultime rezolvime IP adrese). Te si phandlo o thaipe, e aplikacia sikavel jekh pal-vaker thaj kerel buti numa ando akanutni sesia.
- **Pe save saita phandel pe:** kana putres ande ptheni data, pe ni jekh. Palal so thos statsii, ćo browseri bičhalel pe sa-jekh statsia jekh `HEAD` rodipe thaj jekh pala `/favicon.ico`; e statsia dikhel ćiri IP adresa, sar pe sa-jekh avutno.
- **Opcional, na si phandle sar standard:** "DNS signal" bičhalel o anav sa-jekhe host-eskoro ki `cloudflare-dns.com`; "Canary" phandel pe `www.google.com` thaj `www.cloudflare.com` palal sa-jekh serie kontrollenqiri. Te aktivis len, kodola trito partije lena ćiri IP adresa thaj (le DNS-eske) e anava le monitorime host-engere.
- Ni jekh skripto, font vaj nacrtajipe na si lime katar aver domenii. E paji si la jekh CSP politika (`Content-Security-Policy`): o skripto si alavime numa pe bazi e SHA-256 hash le skriptoske andar o file (ni `'unsafe-inline'` le skriptenqe).
- Alavimata kamline numa kana markines len: sikavimata (kana markines "Notify on change"), zor (Web Audio).
- O exportime file (`outpost-log-*.json`) si les ćiri lista le statsienqiri, notiti thaj e ultime IP: dikh les sar privato.

## Limiti thaj dara

- **"Kontakto" phenel numa kaj calo kuja phenda pe o nivelo e rețeaki.** Andar o browseri o HTTP kodo na šaj te genol pe: jekh paji le gresiskiri (404, 500, 502) vaj jekh paji le maintenance-eskiri dikhol vi akana sar "Kontakto". "Shukar" šaj te phenel vi kaj e problema si pe ćiri rig (rețea, VPN, extensia so phandel, firewall), na la saitoski.
- Na kontrolil o kuntinut e pajake, o TLS sertifikato vaj o agor le domenoskero.
- Jekh paji servime prekal HTTPS (sar GitHub Pages) na šaj te kontrolil `http://` statsii (mixed content phandlo katar o browseri): kodola si markime "Unlogged" jekha sikavipeha, na "Shukar". Putar o file lokalo (`file://`) pe HTTP statsii.
- O monitoringo kerel buti numa ko dar o tab si putardo; e browserea spomalinen e timerea ande tabs so na si aktive, thaj jekh phandlo telefono na kontrolil. Na lel o than jekhe monitoring servisoski pe rig le serveroski.
- Na zumavdem e kontrolle pe iste statsii prekal internet; e automatike testuri xasnaisardem jekh simulime rețea.

## Te thos lokalo / offline

Čhing `index.html` thaj putar les ando browseri. O file korkoro na kamel internet; e kontrolle, kai si, kamen access ki monitorime statsii.

## Licenca

MIT, sar phendo ando file; dikh `LICENSE`.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

OUTPOST si jekh monitoro le ajukerimasko pe jekh file, numa ando browser (ni server, ni kont, ni telemetria). Jekh nevi instalacia na phandel pe ni kaste; zumavel numa e statsii save tu thos (HEAD no-cors rodipe thaj /favicon.ico). Opcional, na si phandle sar standard: Cloudflare DNS-over-HTTPS rodimata thaj jekh Google/Cloudflare canary. "Kontakto" phenel numa kaj calo kuja phenda; na šaj te genol HTTP stari kodi. O stari ačhol ando localStorage; e importime file si validime. MIT licenca.

## Istoria / Changelog

- 2.1.0 — 2026-10-27: limiti panelo, zoro-test, 30-đivengeri uptime istoria, stari/offline rindi, `CHANGELOG.md`. Angleder: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: zona le tiparipeske thaj minimo mariba le lekhipeske; zona le tiparipeske thaj o mariba le lekhipeske si ladžardo.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracii, arakhipe pe clickjacking

### 1.2.2 — 2026-10-22
- Validacia le adresenqiri: e IP zapisi so na si kanonike (0x7f000001, 2130706433…) si odbime, thaj e privatne, loopback, link-local vaj intranet adrese phučen akana cinsaripe angleder te si zumavde; e isti kontrola kerel pe vi kana importis jekh jurnalo.
- E nativne prompt()/confirm() kutia sas phagarde e dialogosa so si lokalo, lašo xasnaripe thaj evirime (notiti, nevi kategoria/podkategoria, šuvavipe, import: ćhivipe vaj ekhetanipe).
- Jekh nota paše o seting le sikavimatenqiro phenel kaj e monitoringo kerel buti numa ko dar o tab ačhol putardo.
- Mobilo: ni jekh tekst tele 12 px thaj zona le tiparipeske mai cine 24 px (WCAG 2.5.8).

### 14 oktobri 2026 (v1.1.0)
- Status-raporto (.md, .csv, print / PDF) thaj apromativno "Rod" (FFF.search), vi ande runbook notiti thaj ande episod notiti.
- `.fff.json` backup prekal e ekhetane moduli (core, label, bundle, search); CSP politika nevo ginime (o skripto hash); neve testuri: `tests/fff-r8.test.mjs`.

### 12 oktobri 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: e versia thaj e data le ultime nevipeske si sikado ande aplikacia

### 11 oktobri 2026
- Nasul adrese (spacienca vaj bi jekh lašo host anav, sar "not a url !!") si akana odbime e "Not a valid URL" ande than te avel thode.
- O kuntinut si phandlo ando `<main>`: 0 axe violations (landmark, region); o fundo akana phandel e sasti paji ando bariipe.
- O polje "Rod", o shortcuts `F`, e preciza lava tele e URL polje (o tekst ačhol ando polje kana si odbimo), print stilo; e shortcuts na dikhen akana e kombinacii Ctrl/Alt/Cmd.
- CSP: `script-src` pala SHA-256 hash, bi `'unsafe-inline'`.

## Monitoring kuvertura (2.2.0)

O “Uptime history (30 days)” sa-jekhe statsiake akana sikavel vi kobor vaxt o tab sas putardo (jekh heartbeat but-but minut; jekh xasariba mai bari sar 5 minute lel jekh nevo interval), jekha pal-vakeripeha kaj e xasarimata ko dar o tab si phandlo na si ćhide ando agor. O ginipe lel o start e verdi kana putres 2.2.0 (o palal na šaj te kerel pe nevo), si thaipe ande jekh avri čavi `outpost_watch_v1` (na si ando export le jurnaloskoro), thaj e rindi sikavel pe palal mai cine jekh sas e dilinge. E uptime procentea so si dži akana na ladžan: e kuvertura phenel dži kai šaj te patias len. E eviravimata le neve teksteske: RO thaj EN ćhide, e avere automatike.
