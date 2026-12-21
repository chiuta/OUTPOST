# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila (la kontroloj estas testitaj nur en simulita reto). **Senrete:** la aplikaĵo kaj ĝia protokolo funkcias senrete; la kontrolo de stacioj bezonas interreton (laŭvole: Cloudflare DNS-over-HTTPS kaj la Canary, implicite malŝaltitaj).

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Aŭskultoposteno por viaj retejoj: atingeblo-monitoro en ununura HTML-dosiero, kiu funkcias nur en la retumilo.

**Viva aplikaĵo:** https://chiuta.github.io/OUTPOST/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

OUTPOST kontrolas, el via retumilo, ĉu la retejoj, kiujn vi aldonas, "respondas", konservas la historion de kontroloj kaj paneoj kaj montras al vi staton por ĉiu stacio ("Kontakto", "Silento", "Malforta"). Ne ekzistas servilo, konto aŭ telemezuro; la listo de stacioj kaj la protokolo restas en la `localStorage` de via retumilo. Ĉe la unua malfermo la listo estas malplena (vi povas aldoni tri ekzemplajn staciojn per unu alklako).

La interfaco de la aplikaĵo havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU).

## Funkcioj

Kontrolitaj en la kodo kaj, kie eble, en aŭtomataj testoj (senkapa Chromium, simulita reto):
- Aldono de stacioj (URL, etikedo, kategorio, subkategorio, servilo), grupigo laŭ kategorio aŭ servilo, ordigo (sano, prokrasto, nomo, lastatempaj), filtrilo "nur problemoj".
- "Aŭskulti nun" + "Aŭtomata aŭskultado" (30 s … 30 min), tempolimo 5–30 s, "Konfirmi post" 1–3 kontroloj antaŭ ol stacio montriĝas kiel "Silento".
- Tri signaloj: `HEAD`-peto kun `mode: no-cors`, provo de `favicon.ico` el la origino kaj, laŭvole (implicite malŝaltita), DNS-solvo per Cloudflare DNS-over-HTTPS.
- Epizodoj de paneo (komenco, fino, daŭro, noto), indika prognozo "kutime revenas ene de…", 30-taga buĝeto kontraŭ la celo de disponebleco, poentaro "Sano".
- Prizorgaj fenestroj (30 min … "ĝis mi fermos ĝin"), notoj laŭ runbook-stilo por ĉiu stacio, ripeta rememorigo, trankvilaj horoj, sono kaj sciigoj de la retumilo ĉe ŝanĝo.
- Laŭvola "Canary" (implicite malŝaltita): kontrolas google.com kaj cloudflare.com por distingi problemon de via propra konekto de problemo de la stacioj.
- Eksporto/importo de la protokolo (JSON), "Kunhavigi statan paĝon" (senmova HTML-momentfoto), SVG-insigno por ĉiu stacio, sinkronigo inter langetoj, resumo "Dum vi forestis".
- Kampo "Trovi": filtras la liston laŭ nomo, URL, kategorio, subkategorio aŭ servilo (ekde 1.1.0 ankaŭ proksimume, inkluzive en notoj), kun klara mesaĝo kiam ne ekzistas kongruoj.
- Validigo kun precizaj mesaĝoj sub la URL-kampo (spacoj, nesubtenata skemo, nevalida gastiganto); tio, kion vi tajpis, restas en la kampo se la adreso estas rifuzita aŭ duobligita.
- Presa stilo: dum presado restas nur la stacioj, sen la regiloj.
- Fulmoklavoj: `/` (la aldona kampo), `F` (la kampo "Trovi"; Esc malplenigas ĝin), `L` (aŭskulti nun), `E` (eksporti); ili ne ekagas kiam Ctrl/Alt/Cmd estas premitaj (Ctrl+F restas tiu de la retumilo).
- **Publika stata paĝo (2.0.0):** "Publika stata paĝo (30 tagoj)" generas senmovan, senskriptan HTML-dosieron kun strikta CSP: ĝenerala stato, ĉiutagaj strioj de 30 tagoj por ĉiu stacio (UTC), 30-taga disponebleco kaj listo de okazaĵoj, plus SHA-256-linio. Opcioj: kaŝi URL-ojn, inkluzivi notojn pri okazaĵoj (implicite malŝaltita). Ĝi estas momentfoto kaj ne ĝisdatiĝas mem.
- **Prometheus-metrikoj kaj malrapida alarmo (2.0.0):** "Metrikoj (Prometheus)" elŝutas `.prom`-dosieron en teksta formato (uzebla kun la textfile collector); "Malrapida alarmo" avertas loke (toast, sono, sciigo) post du sinsekvaj mezuroj super la limo kaj kiam ĝi revenas sub ĝin.
- **Limoj deklaritaj en la aplikaĵo (2.1.0):** videbla panelo, "Limoj de monitorado en la retumilo", malfermita dum la listo estas malplena (faldita kiam stacioj ekzistas): la monitorado funkcias nur dum la langeto estas malfermita (fermita langeto, ŝlosita telefono aŭ malrapidigitaj fonaj tempoŝaltiloj = neniuj kontroloj); CORS igas la respondon "io respondis", ne HTTP-stato; "Silento" povas esti loka problemo; kaj, grave, **la procentoj de disponebleco kovras la tutan tempon ekde la aldono de la stacio, kaj periodoj kun fermita langeto kalkuliĝas kiel "funkcias" (krom paneo jam malfermita), do ili povas troigi la disponeblecon**. Mallonga noto aperas ankaŭ apud "Aŭtomata aŭskultado" kiam ĝi estas ŝaltita.
- **Sontesto (2.1.0):** butono "Testi sonon" ludas la malaltan tonon ("Silento") kaj poste la altan tonon ("Kontakto"), ignorante trankvilajn horojn. Sono kaj sciigoj ĉe ŝanĝo jam ekzistis.
- **Historio de disponebleco (2.1.0):** ĉiu stacio havas faldeblan "Historion de disponebleco (30 tagoj)" kun unu strio por UTC-tago (verda = sen paneo, sukcena ≥ 95%, ruĝa < 95%, griza = ne monitorata) kaj la 30-taga procento, kalkulita el la samaj epizodoj de paneo kiel la publika stata paĝo. La stato malfermita/fermita konserviĝas tra reŝargoj.

## Novaj funkcioj (1.1.0)

- **Raporto pri stato**: "Raporto (.md)" kaj "Raporto (.csv)" eksportas la tabelon de stacioj (stato, prokrasto, disponebleco dum 24 h / 7 tagoj / 30 tagoj kalkulita laŭ la tempo, lasta kontrolo), la okazaĵojn de la lastaj 30 tagoj kun iliaj notoj, kaj la runbook-notojn; "Presi raporton" pretigas folion por presado / PDF. La raporto **ne enhavas IP-adresojn**. CSV-kampoj, kiuj povus esti interpretataj kiel kalkultabelaj formuloj, estas neŭtraligitaj per apostrofo.
- **Tolerema "Trovi"**: krom la malnova laŭvorta kongruo, ĝi serĉas proksimume (tajperaroj, diakritaj signoj ignoritaj) kaj ankaŭ en runbook-notoj kaj notoj de epizodoj.
- Sekurkopio `.fff.json` (la komuna modulo "fff-kit", loka, sen reto): malfermita el la dialogo, kiu aperas alklakante la version en la piedlinio (eksporto, pasvorte ĉifrita eksporto, importo kun konfirmo, forigo de la datumoj de la aplikaĵo). La sekurkopio inkluzivas la ŝlosilon `outpost_state_v1`, do **ĝi inkluzivas la solvitajn IP-adresojn**: traktu ĝin kiel privatan aŭ eksportu ĝin ĉifritan.
- La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU); la tradukoj estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## Gvidilo por uzantoj

1. Malfermu la paĝon. Komence la listo estas malplena; premu "Aldoni 3 ekzemplajn staciojn" por vidi kiel ĝi aspektas, aŭ tajpu URL en "Aldoni stacion" kaj premu "Aldoni stacion".
2. Premu "Aŭskulti nun" (aŭ elektu "Aŭtomata aŭskultado"). Ĉiu stacio ricevas staton: "Kontakto" (io respondis), "Silento" (neniu respondo), "Malforta" (kontraŭdiraj signaloj).
3. Malfermu "Kiel funkcias la aŭskultado" en la piedlinio por klarigo de la signaloj.
4. Uzu "Eksporti protokolon" por sekurkopio kaj "Importi protokolon" por movi la liston al alia retumilo/aparato (ĉe importo vi povas anstataŭigi aŭ kunfandi).
5. "Kunhavigi statan paĝon" elŝutas senmovan HTML-dosieron, sen skripto, kiun vi povas alŝuti ien ajn.
6. Por ŝalti la DNS-signalon aŭ la "canary", marku ilin en la kontrolpanelo (vidu sube kio estas sendata kaj al kiu).

## Privateco kaj reto

- **Loka konservado:** `localStorage`, ŝlosilo `outpost_state_v1` (stacioj, historio, epizodoj, notoj, agordoj, la lastaj solvitaj IP-adresoj). Se la konservado estas blokita, la aplikaĵo montras averton kaj funkcias nur por la nuna seanco.
- **Al kiuj retejoj ĝi konektiĝas:** ĉe la unua malfermo, al neniu. Post kiam vi aldonas staciojn, via retumilo sendas al ĉiu stacio unu `HEAD`-peton kaj unu por `/favicon.ico`; la stacio vidas vian IP-adreson, kiel ĉe iu ajn vizitanto.
- **Laŭvole, implicite malŝaltitaj:** la "DNS-signalo" sendas la nomon de ĉiu gastiganto al `cloudflare-dns.com`; la "Canary" kontaktas `www.google.com` kaj `www.cloudflare.com` post ĉiu serio de kontroloj. Se vi ŝaltas ilin, tiuj triaj partioj ricevas vian IP-adreson kaj (por DNS) la nomojn de la monitorataj gastigantoj.
- Neniuj skriptoj, tiparoj aŭ bildoj estas ŝargataj de aliaj domajnoj. La paĝo havas CSP-politikon (`Content-Security-Policy`): la skripto estas permesata nur surbaze de la SHA-256-haŝo de la skripto en la dosiero (sen `'unsafe-inline'` por skriptoj).
- Permesoj estas petataj nur kiam vi markas ilin: sciigoj (kiam vi markas "Sciigi ĉe ŝanĝo"), sono (Web Audio).
- La eksportita dosiero (`outpost-log-*.json`) enhavas vian liston de stacioj, notojn kaj la lastajn IP-ojn: traktu ĝin kiel privatan.

## Limoj kaj avertoj

- **"Kontakto" nur signifas, ke io respondis sur reto-nivelo.** El la retumilo la HTTP-kodo ne povas esti legata: erarpaĝo (404, 500, 502) aŭ prizorga paĝo ankoraŭ aperas kiel "Kontakto". "Silento" povas ankaŭ signifi, ke la problemo estas ĉe vi (reto, VPN, blokanta etendaĵo, fajroŝirmilo), ne ĉe la retejo.
- Ĝi ne kontrolas la enhavon de la paĝo, la TLS-atestilon aŭ la limdaton de la domajno.
- Paĝo servata per HTTPS (kiel GitHub Pages) ne povas kontroli `http://`-staciojn (miksita enhavo blokita de la retumilo): tiuj estas markataj "Nerekordita" kun klarigo, ne "Silento". Malfermu la dosieron loke (`file://`) por HTTP-stacioj.
- La monitorado funkcias nur dum la langeto estas malfermita; retumiloj malrapidigas tempoŝaltilojn en neaktivaj langetoj, kaj ŝlosita telefono ne kontrolas. Ĝi ne anstataŭas servil-flankan monitoran servon.
- Mi ne testis la kontrolojn sur realaj stacioj tra interreto; la aŭtomataj testoj uzis simulitan reton.

## Lanĉo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en la retumilo. La dosiero mem ne bezonas interreton; la kontroloj, kompreneble, bezonas aliron al la monitorataj stacioj.

## Licenco

MIT, kiel deklarite en la dosiero; vidu `LICENSE`.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

OUTPOST estas ununura-dosiera, nur-retumila atingeblo-monitoro (sen servilo, sen konto, sen telemezuro). Freŝa instalo kontaktas nenion; ĝi nur provas la staciojn, kiujn vi aldonas (HEAD no-cors peto plus /favicon.ico). Laŭvole, implicite malŝaltitaj: Cloudflare DNS-over-HTTPS-serĉoj kaj Google/Cloudflare-canary. "Kontakto" nur signifas, ke io respondis; ĝi ne povas legi HTTP-statkodojn. La stato loĝas en localStorage; importitaj dosieroj estas validigataj. MIT-licenco.

## Historio / Ŝanĝprotokolo

- 2.1.0 — 2026-10-27: panelo de limoj, sontesto, 30-taga historio de disponebleco, linioj pri stato/senrete, `CHANGELOG.md`. Antaŭe: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksto-grandeco; tuŝcelaj areoj kaj teksto-grandeco korektitaj.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking

### 1.2.2 — 2026-10-22
- Validigo de adresoj: nekanonaj IP-skribmanieroj (0x7f000001, 2130706433…) estas rifuzataj, kaj privataj, loopback, link-local aŭ intraretaj adresoj nun petas konfirmon antaŭ esti provataj; la sama kontrolo okazas dum importo de protokolo.
- La denaskaj prompt()/confirm()-skatoloj estis anstataŭigitaj per alireblaj, tradukitaj dialogoj (notoj, nova kategorio/subkategorio, malplenigo, importo: anstataŭigi aŭ kunfandi).
- Noto apud la agordo de sciigoj diras, ke la monitorado funkcias nur dum la langeto restas malfermita.
- Poŝtelefone: neniu teksto sub 12 px kaj tuŝcelaj areoj de almenaŭ 24 px (WCAG 2.5.8).

### 14 oktobro 2026 (v1.1.0)
- Raporto pri stato (.md, .csv, presado / PDF) kaj proksimuma "Trovi" (FFF.search), inkluzive en runbook-notoj kaj notoj de epizodoj.
- Sekurkopio `.fff.json` per la komunaj moduloj (core, label, bundle, search); CSP-politiko rekalkulita (la haŝo de la skripto); novaj testoj: `tests/fff-r8.test.mjs`.

### 12 oktobro 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo montriĝas en la aplikaĵo

### 11 oktobro 2026
- Nevalidaj adresoj (kun spacoj aŭ sen valida gastiga nomo, ekz. "not a url !!") nun estas rifuzataj per "Nevalida URL" anstataŭ esti aldonataj.
- La enhavo estas envolvita en `<main>`: 0 axe-malobservoj (landmark, region); la fono nun kovras la plenan alton de la paĝo.
- Kampo "Trovi", la fulmoklavo `F`, precizaj validigaj mesaĝoj sub la URL-kampo (la teksto restas en la kampo ĉe rifuzo), presa stilo; la fulmoklavoj nun ignoras kombinojn kun Ctrl/Alt/Cmd.
- CSP: `script-src` per SHA-256-haŝo, sen `'unsafe-inline'`.

## Kovrado de monitorado (2.2.0)

La "Historio de disponebleco (30 tagoj)" de ĉiu stacio nun montras ankaŭ kiom da la tempo la langeto estis malfermita (pulso ĉirkaŭ ĉiun minuton; interspaco pli ol 5 minutoj komencas novan intervalon), kun averto, ke paneoj dum la langeto estas fermita ne estas registrataj. La kalkulado komenciĝas la unuan fojon, kiam 2.2.0 estas malfermita (la pasinteco ne povas esti rekonstruita), estas konservata en aparta ŝlosilo `outpost_watch_v1` (ne parto de la eksporto de la protokolo), kaj la linio aperas post almenaŭ unu horo da datumoj. La ekzistantaj procentoj de disponebleco ne ŝanĝiĝas; la kovrado klarigas, kiagrade oni povas fidi ilin. Tradukoj de la nova teksto: RO kaj EN skribitaj, la aliaj aŭtomataj.
