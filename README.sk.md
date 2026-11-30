# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná (kontroly boli testované iba na simulovanej sieti). **Offline:** aplikácia a jej denník fungujú offline; na kontrolu staníc je potrebný internet (voliteľne: Cloudflare DNS-over-HTTPS a Canary, predvolene vypnuté).

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Odposluchová stanica pre vaše weby: monitor dostupnosti v jedinom súbore HTML, ktorý beží iba v prehliadači.

**Živá aplikácia:** https://chiuta.github.io/OUTPOST/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

OUTPOST z vášho prehliadača kontroluje, či weby, ktoré pridáte, „odpovedajú“, uchováva históriu kontrol a výpadkov a zobrazuje vám stav každej stanice („Kontakt“, „Ticho“, „Slabý signál“). Neexistuje žiadny server, účet ani telemetria; zoznam staníc a denník zostávajú v `localStorage` vášho prehliadača. Pri prvom otvorení je zoznam prázdny (jedným kliknutím môžete pridať tri ukážkové stanice).

Rozhranie aplikácie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU).

## Funkcie

Overené v kóde a, kde je to možné, v automatických testoch (headless Chromium, simulovaná sieť):
- Pridávanie staníc (URL, štítok, kategória, podkategória, server), zoskupovanie podľa kategórie alebo servera, triedenie (zdravie, latencia, názov, nedávne), filter „iba problémy“.
- „Počúvať teraz“ + „Automatické počúvanie“ (30 s … 30 min), časový limit 5–30 s, „Potvrdiť po“ 1–3 kontrolách, kým sa stanica zobrazí ako „Ticho“.
- Tri signály: požiadavka `HEAD` s `mode: no-cors`, sondovanie `favicon.ico` z pôvodu (origin) a voliteľne (predvolene vypnuté) preklad DNS cez Cloudflare DNS-over-HTTPS.
- Epizódy výpadkov (začiatok, koniec, trvanie, poznámka), orientačná predpoveď „zvyčajne sa obnoví do…“, 30-dňový rozpočet voči cieľu dostupnosti, skóre „Zdravie“.
- Okná údržby (30 min … „kým ho nezavriem“), poznámky v štýle runbooku pre každú stanicu, opakované pripomenutie, tiché hodiny, zvuk a upozornenia prehliadača pri zmene.
- Voliteľný „Canary“ (predvolene vypnutý): kontroluje google.com a cloudflare.com, aby rozlíšil problém vášho vlastného pripojenia od problému staníc.
- Export/import denníka (JSON), „Zdieľať stránku stavu“ (statický HTML snímok), SVG odznak pre každú stanicu, synchronizácia medzi kartami, súhrn „Kým ste boli preč“.
- Pole „Hľadať“: filtruje zoznam podľa názvu, URL, kategórie, podkategórie alebo servera (od 1.1.0 aj približne, vrátane poznámok), s jasnou správou, keď neexistujú žiadne zhody.
- Validácia s presnými správami pod poľom URL (medzery, nepodporovaná schéma, neplatný hostiteľ); to, čo ste napísali, zostane v poli, ak je adresa odmietnutá alebo duplicitná.
- Štýl tlače: pri tlači zostanú iba stanice, bez ovládacích prvkov.
- Klávesové skratky: `/` (pole na pridanie), `F` (pole Hľadať; Esc ho vymaže), `L` (počúvať teraz), `E` (exportovať); nespúšťajú sa pri stlačenom Ctrl/Alt/Cmd (Ctrl+F zostáva prehliadaču).
- **Verejná stránka stavu (2.0.0):** „Public status page (30 days)“ vytvorí statický súbor HTML bez skriptov so striktnou CSP: celkový stav, denné stĺpce za 30 dní pre každú stanicu (UTC), 30-dňová dostupnosť a zoznam incidentov, plus riadok SHA-256. Možnosti: skryť URL, zahrnúť poznámky k incidentom (predvolene vypnuté). Je to snímok a sám sa neaktualizuje.
- **Metriky Prometheus a upozornenie na pomalosť (2.0.0):** „Metrics (Prometheus)“ stiahne súbor `.prom` v textovom formáte (použiteľný s textfile collectorom); „Slow alert“ lokálne upozorní (toast, zvuk, oznámenie) po dvoch po sebe idúcich meraniach nad limitom a keď sa hodnota vráti pod neho.
- **Obmedzenia uvedené v aplikácii (2.1.0):** viditeľný panel „Limits of in-browser monitoring“, otvorený, kým je zoznam prázdny (zbalený, keď stanice existujú): monitorovanie funguje, iba kým je karta otvorená (zatvorená karta, zamknutý telefón alebo obmedzené časovače na pozadí = žiadne kontroly); CORS spôsobuje, že odpoveďou je „niečo odpovedalo“, nie stav HTTP; „Ticho“ môže byť lokálny problém; a dôležité, **percentá dostupnosti pokrývajú celý čas od pridania stanice a obdobia so zatvorenou kartou sa počítajú ako „v prevádzke“ (okrem už otvoreného výpadku), takže môžu dostupnosť nadhodnocovať**. Krátka poznámka sa zobrazí aj vedľa „Automatického počúvania“, keď je zapnuté.
- **Test zvuku (2.1.0):** tlačidlo „Test sound“ prehrá nízky tón („Ticho“) a potom vysoký tón („Kontakt“), pričom ignoruje tiché hodiny. Zvuk a upozornenia pri zmene už existovali.
- **História dostupnosti (2.1.0):** každá stanica má zbaliteľnú sekciu „Uptime history (30 days)“ s jedným stĺpcom na deň UTC (zelená = bez výpadku, jantárová ≥ 95 %, červená < 95 %, sivá = nesledované) a 30-dňovým percentom, vypočítaným z rovnakých epizód výpadkov ako verejná stránka stavu. Stav otvorené/zatvorené sa zachová pri obnovení.

## Nové funkcie (1.1.0)

- **Správa o stave**: „Report (.md)“ a „Report (.csv)“ exportujú tabuľku staníc (stav, latencia, dostupnosť za 24 h / 7 dní / 30 dní vypočítaná v čase, posledná kontrola), incidenty za posledných 30 dní s ich poznámkami a poznámky runbooku; „Print report“ pripraví hárok na tlač / PDF. Správa **neobsahuje adresy IP**. Polia CSV, ktoré by sa mohli interpretovať ako vzorce tabuľky, sa neutralizujú apostrofom.
- **Tolerantné „Hľadať“**: popri pôvodnej doslovnej zhode hľadá aj približne (preklepy, diakritika sa ignoruje) a tiež v poznámkach runbooku a poznámkach epizód.
- Záloha `.fff.json` (zdieľaný modul „fff-kit“, lokálny, bez siete): otvára sa z dialógu, ktorý sa zobrazí po kliknutí na verziu v pätičke (export, export zašifrovaný heslom, import s potvrdením, odstránenie údajov aplikácie). Záloha obsahuje kľúč `outpost_state_v1`, takže **obsahuje preložené adresy IP**: považujte ju za súkromnú alebo ju exportujte zašifrovanú.
- Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU); preklady sú automatické a nie sú overené rodenými hovorcami.

## Používateľská príručka

1. Otvorte stránku. Spočiatku je zoznam prázdny; stlačte „Add 3 example stations“, aby ste videli, ako to vyzerá, alebo zadajte URL do „Add a station“ a stlačte „Add station“.
2. Stlačte „Listen now“ (alebo zvoľte „Auto-listen“). Každá stanica dostane stav: „Kontakt“ (niečo odpovedalo), „Ticho“ (žiadna odpoveď), „Slabý signál“ (protichodné signály).
3. Otvorte „How the listening works“ v pätičke, kde nájdete vysvetlenie signálov.
4. Použite „Export log“ na zálohu a „Import log“ na presun zoznamu do iného prehliadača/zariadenia (pri importe môžete nahradiť alebo zlúčiť).
5. „Share status page“ stiahne statický súbor HTML bez skriptov, ktorý môžete nahrať kamkoľvek.
6. Ak chcete zapnúť signál DNS alebo „canary“, zaškrtnite ich v ovládacom paneli (čo sa posiela a komu, pozrite nižšie).

## Súkromie a sieť

- **Lokálne úložisko:** `localStorage`, kľúč `outpost_state_v1` (stanice, história, epizódy, poznámky, nastavenia, posledné preložené adresy IP). Ak je úložisko zablokované, aplikácia zobrazí upozornenie a funguje iba pre aktuálnu reláciu.
- **S ktorými webmi sa spája:** pri prvom otvorení so žiadnym. Po pridaní staníc váš prehliadač pošle každej stanici jednu požiadavku `HEAD` a jednu na `/favicon.ico`; stanica vidí vašu adresu IP, ako pri každom návštevníkovi.
- **Voliteľné, predvolene vypnuté:** „DNS signal“ posiela názov každého hostiteľa na `cloudflare-dns.com`; „Canary“ kontaktuje `www.google.com` a `www.cloudflare.com` po každej sérii kontrol. Ak ich zapnete, tieto tretie strany dostanú vašu adresu IP a (pri DNS) názvy sledovaných hostiteľov.
- Nenačítavajú sa žiadne skripty, písma ani obrázky z iných domén. Stránka má politiku CSP (`Content-Security-Policy`): skript je povolený iba na základe hašu SHA-256 skriptu v súbore (bez `'unsafe-inline'` pre skripty).
- Povolenia sa žiadajú, iba keď ich zaškrtnete: upozornenia (pri zaškrtnutí „Notify on change“), zvuk (Web Audio).
- Exportovaný súbor (`outpost-log-*.json`) obsahuje váš zoznam staníc, poznámky a najnovšie adresy IP: považujte ho za súkromný.

## Obmedzenia a upozornenia

- **„Kontakt“ znamená iba to, že na úrovni siete niečo odpovedalo.** Z prehliadača sa nedá prečítať kód HTTP: chybová stránka (404, 500, 502) alebo stránka údržby sa stále zobrazí ako „Kontakt“. „Ticho“ môže tiež znamenať, že problém je na vašej strane (sieť, VPN, blokujúce rozšírenie, firewall), nie na strane webu.
- Nekontroluje obsah stránky, certifikát TLS ani expiráciu domény.
- Stránka poskytovaná cez HTTPS (ako GitHub Pages) nemôže kontrolovať stanice `http://` (zmiešaný obsah blokuje prehliadač): tie sú označené ako „Nezaznamenané“ s vysvetlením, nie „Ticho“. Pre stanice HTTP otvorte súbor lokálne (`file://`).
- Monitorovanie funguje, iba kým je karta otvorená; prehliadače spomaľujú časovače v neaktívnych kartách a zamknutý telefón nekontroluje. Nenahrádza službu monitorovania na strane servera.
- Kontroly som netestoval na skutočných staniciach cez internet; automatické testy používali simulovanú sieť.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači. Samotný súbor internet nepotrebuje; kontroly, samozrejme, potrebujú prístup k sledovaným staniciam.

## Licencia

MIT, ako je uvedené v súbore; pozri `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

OUTPOST je monitor dostupnosti v jedinom súbore, iba v prehliadači (bez servera, bez účtu, bez telemetrie). Čerstvá inštalácia nekontaktuje nič; iba sonduje stanice, ktoré pridáte (požiadavka HEAD no-cors plus /favicon.ico). Voliteľné, predvolene vypnuté: dopyty Cloudflare DNS-over-HTTPS a canary Google/Cloudflare. „Kontakt“ znamená iba to, že niečo odpovedalo; nedokáže čítať stavové kódy HTTP. Stav žije v localStorage; importované súbory sa validujú. Licencia MIT.

## História / Zoznam zmien

- 2.1.0 — 2026-10-27: panel obmedzení, test zvuku, 30-dňová história dostupnosti, riadky stavu/offline, `CHANGELOG.md`. Predtým: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Validácia adries: nekanonické zápisy IP (0x7f000001, 2130706433…) sa odmietajú a súkromné, loopback, link-local alebo intranetové adresy teraz pred sondovaním žiadajú o potvrdenie; rovnaká kontrola prebieha aj pri importe denníka.
- Natívne okná prompt()/confirm() boli nahradené prístupnými, preloženými dialógmi (poznámky, nová kategória/podkategória, vymazanie, import: nahradiť alebo zlúčiť).
- Poznámka vedľa nastavenia upozornení uvádza, že monitorovanie beží, iba kým karta zostáva otvorená.
- Mobil: žiadny text pod 12 px a dotykové plochy aspoň 24 px (WCAG 2.5.8).

### 14. októbra 2026 (v1.1.0)
- Správa o stave (.md, .csv, tlač / PDF) a približné „Hľadať“ (FFF.search), vrátane poznámok runbooku a poznámok epizód.
- Záloha `.fff.json` cez zdieľané moduly (core, label, bundle, search); politika CSP prepočítaná (haš skriptu); nové testy: `tests/fff-r8.test.mjs`.

### 12. októbra 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii

### 11. októbra 2026
- Neplatné adresy (s medzerami alebo bez platného názvu hostiteľa, napr. „not a url !!“) sa teraz odmietnu so správou „Not a valid URL“ namiesto pridania.
- Obsah je obalený v `<main>`: 0 porušení axe (landmark, region); pozadie teraz pokrýva celú výšku stránky.
- Pole „Hľadať“, skratka `F`, presné validačné správy pod poľom URL (text zostane v poli pri odmietnutí), štýl tlače; skratky teraz ignorujú kombinácie s Ctrl/Alt/Cmd.
- CSP: `script-src` podľa hašu SHA-256, bez `'unsafe-inline'`.

## Pokrytie monitorovania (2.2.0)

„Uptime history (30 days)“ každej stanice teraz zobrazuje aj to, ako dlho bola karta otvorená (tlkot srdca približne každú minútu; medzera dlhšia ako 5 minút začína nový interval), s upozornením, že výpadky počas zatvorenej karty sa nezaznamenávajú. Počítanie začína pri prvom otvorení verzie 2.2.0 (minulosť sa nedá rekonštruovať), ukladá sa do samostatného kľúča `outpost_watch_v1` (nie je súčasťou exportu denníka) a riadok sa zobrazí po aspoň jednej hodine údajov. Existujúce percentá dostupnosti sa nezmenili; pokrytie vysvetľuje, nakoľko im možno dôverovať. Preklady nového textu: RO a EN napísané, ostatné automatické.
