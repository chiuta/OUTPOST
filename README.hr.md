# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna (provjere testirane samo na simuliranoj mreži). **Izvan mreže:** aplikacija i njezin dnevnik rade izvan mreže; provjera postaja zahtijeva internet (izborno: Cloudflare DNS-over-HTTPS i Canary, prema zadanim postavkama isključeni).

Jezici sučelja: **rumunjski, engleski, francuski, talijanski, španjolski, portugalski (PT), njemački, mađarski**

Osmatračnica za vaše web-stranice: monitor dostupnosti u jednoj HTML datoteci koji radi isključivo u pregledniku.

**Aplikacija uživo:** https://chiuta.github.io/OUTPOST/

![Snimka zaslona](screenshot.en.png)

## Što je to

OUTPOST iz vašeg preglednika provjerava „odgovaraju” li stranice koje dodate, čuva povijest provjera i prekida te za svaku postaju prikazuje stanje („Kontakt”, „Tišina”, „Slab signal”). Nema poslužitelja, računa ni telemetrije; popis postaja i dnevnik ostaju u `localStorage` vašeg preglednika. Pri prvom otvaranju popis je prazan (jednim klikom možete dodati tri primjerne postaje).

Sučelje aplikacije dostupno je na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU).

## Značajke

Provjereno u kodu i, gdje je moguće, u automatiziranim testovima (headless Chromium, simulirana mreža):
- Dodavanje postaja (URL, oznaka, kategorija, potkategorija, poslužitelj), grupiranje po kategoriji ili poslužitelju, sortiranje (zdravlje, latencija, naziv, nedavno), filtar „samo problemi”.
- „Slušaj sada” + „Automatsko slušanje” (30 s … 30 min), vremensko ograničenje 5–30 s, „Potvrdi nakon” 1–3 provjere prije nego što se postaja prikaže kao „Tišina”.
- Tri signala: zahtjev `HEAD` s `mode: no-cors`, provjera `favicon.ico` s izvora i, izborno (prema zadanim postavkama isključeno), DNS razrješavanje putem Cloudflare DNS-over-HTTPS.
- Epizode prekida (početak, kraj, trajanje, bilješka), okvirna procjena „obično se vraća unutar…”, 30-dnevni proračun u odnosu na cilj dostupnosti (uptime), ocjena „Zdravlje”.
- Prozori održavanja (30 min … „dok ih ne zatvorim”), bilješke po postaji u stilu runbooka, ponavljajući podsjetnik, tihi sati, zvuk i obavijesti preglednika pri promjeni.
- Izborni „Canary” (prema zadanim postavkama isključen): provjerava google.com i cloudflare.com kako bi razlikovao problem vlastite veze od problema postaja.
- Izvoz/uvoz dnevnika (JSON), „Podijeli stranicu statusa” (statična HTML snimka), SVG značka po postaji, sinkronizacija između kartica, sažetak „Dok vas nije bilo”.
- Polje „Traži”: filtrira popis po nazivu, URL-u, kategoriji, potkategoriji ili poslužitelju (od 1.1.0 i približno, uključujući bilješke), s izričitom porukom kada nema podudaranja.
- Provjera valjanosti s točnim porukama ispod polja za URL (razmaci, nepodržana shema, nevaljan host); ono što ste upisali ostaje u polju ako je adresa odbijena ili duplicirana.
- Stil ispisa: pri ispisu ostaju samo postaje, bez kontrola.
- Prečaci: `/` (polje za dodavanje), `F` (polje „Traži”; Esc ga briše), `L` (slušaj sada), `E` (izvoz); ne aktiviraju se uz pritisnut Ctrl/Alt/Cmd (Ctrl+F ostaje preglednikov).
- **Javna stranica statusa (2.0.0):** „Javna stranica statusa (30 dana)” generira statičnu HTML datoteku bez skripti sa strogim CSP-om: ukupno stanje, dnevne trake za 30 dana po postaji (UTC), 30-dnevnu dostupnost (uptime) i popis incidenata, uz redak SHA-256. Opcije: sakrij URL-ove, uključi bilješke o incidentima (prema zadanim postavkama isključeno). To je snimka i ne ažurira se sama.
- **Prometheus metrike i upozorenje o sporosti (2.0.0):** „Metrike (Prometheus)” preuzima tekstualnu datoteku `.prom` (upotrebljivu s textfile collectorom); „Upozorenje o sporosti” upozorava lokalno (poruka, zvuk, obavijest) nakon dva uzastopna mjerenja iznad granice i kada se vrijednost vrati ispod nje.
- **Ograničenja navedena u aplikaciji (2.1.0):** vidljiva ploča „Ograničenja nadzora u pregledniku”, otvorena dok je popis prazan (sažeta kada postoje postaje): nadzor radi samo dok je kartica otvorena (zatvorena kartica, zaključan telefon ili usporeni tajmeri u pozadini = nema provjera); CORS odgovor svodi na „nešto je odgovorilo”, a ne na HTTP status; „Tišina” može biti lokalni problem; i, što je važno, **postoci dostupnosti (uptime) obuhvaćaju cijelo vrijeme otkako je postaja dodana, a razdoblja sa zatvorenom karticom računaju se kao „dostupno” (osim već otvorenog prekida), pa mogu precijeniti dostupnost**. Kratka napomena pojavljuje se i pokraj „Automatsko slušanje” kada je uključeno.
- **Test zvuka (2.1.0):** gumb „Testiraj zvuk” reproducira niski ton („Tišina”), a zatim visoki ton („Kontakt”), zanemarujući tihe sate. Zvuk i obavijesti pri promjeni već su postojali.
- **Povijest dostupnosti (2.1.0):** svaka postaja ima sklopivu „Povijest dostupnosti (30 dana)” s jednom trakom po UTC danu (zeleno = bez prekida, jantarno ≥ 95%, crveno < 95%, sivo = nije nadzirano) i 30-dnevnim postotkom, izračunato iz istih epizoda prekida kao javna stranica statusa. Stanje otvoreno/zatvoreno čuva se pri osvježavanju.

## Nove značajke (1.1.0)

- **Izvještaj o statusu**: „Izvještaj (.md)” i „Izvještaj (.csv)” izvoze tablicu postaja (stanje, latencija, dostupnost u 24 h / 7 dana / 30 dana izračunata tijekom vremena, zadnja provjera), incidente iz zadnjih 30 dana s njihovim bilješkama i bilješke runbooka; „Ispiši izvještaj” priprema list za ispis / PDF. Izvještaj **ne sadrži IP adrese**. CSV polja koja bi se mogla protumačiti kao formule proračunske tablice neutraliziraju se apostrofom.
- **Tolerantno „Traži”**: osim dosadašnjeg doslovnog podudaranja, traži i približno (tipfeleri, dijakritici se zanemaruju) te u bilješkama runbooka i bilješkama epizoda.
- Sigurnosna kopija `.fff.json` (zajednički modul „fff-kit”, lokalan, bez mreže): otvara se iz dijaloga koji se pojavljuje klikom na verziju u podnožju (izvoz, izvoz šifriran lozinkom, uvoz uz potvrdu, brisanje podataka aplikacije). Kopija uključuje ključ `outpost_state_v1`, pa **uključuje razriješene IP adrese**: tretirajte je kao privatnu ili je izvezite šifriranu.
- Sučelje je na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU); prijevodi su automatski i nisu provjereni od izvornih govornika.

## Korisnički vodič

1. Otvorite stranicu. U početku je popis prazan; pritisnite „Dodaj 3 primjerne postaje” da vidite kako izgleda ili upišite URL u „Dodaj postaju” i pritisnite „Dodaj postaju”.
2. Pritisnite „Slušaj sada” (ili odaberite „Automatsko slušanje”). Svaka postaja dobiva stanje: „Kontakt” (nešto je odgovorilo), „Tišina” (nema odgovora), „Slab signal” (proturječni signali).
3. Otvorite „Kako funkcionira slušanje” u podnožju za objašnjenje signala.
4. Koristite „Izvezi dnevnik” za sigurnosnu kopiju i „Uvezi dnevnik” za prijenos popisa u drugi preglednik/uređaj (pri uvozu možete zamijeniti ili spojiti).
5. „Podijeli stranicu statusa” preuzima statičnu HTML datoteku, bez skripte, koju možete postaviti bilo gdje.
6. Za uključivanje DNS signala ili „canaryja” označite ih na upravljačkoj ploči (u nastavku pogledajte što se šalje i kome).

## Privatnost i mreža

- **Lokalna pohrana:** `localStorage`, ključ `outpost_state_v1` (postaje, povijest, epizode, bilješke, postavke, zadnje razriješene IP adrese). Ako je pohrana blokirana, aplikacija prikazuje upozorenje i radi samo za trenutačnu sesiju.
- **Na koje se stranice povezuje:** pri prvom otvaranju ni na jednu. Nakon što dodate postaje, vaš preglednik svakoj postaji šalje jedan zahtjev `HEAD` i jedan za `/favicon.ico`; postaja vidi vašu IP adresu, kao i kod svakog posjetitelja.
- **Izborno, prema zadanim postavkama isključeno:** „DNS signal” šalje ime svakog hosta na `cloudflare-dns.com`; „Canary” kontaktira `www.google.com` i `www.cloudflare.com` nakon svake serije provjera. Ako ih uključite, te treće strane primaju vašu IP adresu i (za DNS) imena nadziranih hostova.
- Ne učitavaju se skripte, fontovi ni slike s drugih domena. Stranica ima CSP politiku (`Content-Security-Policy`): skripta je dopuštena samo na temelju SHA-256 sažetka skripte u datoteci (bez `'unsafe-inline'` za skripte).
- Dopuštenja se traže samo kad ih označite: obavijesti (kad označite „Obavijesti o promjeni”), zvuk (Web Audio).
- Izvezena datoteka (`outpost-log-*.json`) sadrži vaš popis postaja, bilješke i zadnje IP adrese: tretirajte je kao privatnu.

## Ograničenja i upozorenja

- **„Kontakt” znači samo da je nešto odgovorilo na mrežnoj razini.** Iz preglednika se HTTP kod ne može pročitati: stranica s pogreškom (404, 500, 502) ili stranica o održavanju i dalje se prikazuje kao „Kontakt”. „Tišina” može značiti i da je problem na vašoj strani (mreža, VPN, proširenje koje blokira, vatrozid), a ne na stranici.
- Ne provjerava sadržaj stranice, TLS certifikat ni istek domene.
- Stranica posluživana putem HTTPS-a (poput GitHub Pages) ne može provjeravati postaje s `http://` (preglednik blokira miješani sadržaj): one se označavaju kao „Nezabilježeno” s objašnjenjem, a ne kao „Tišina”. Za HTTP postaje otvorite datoteku lokalno (`file://`).
- Nadzor radi samo dok je kartica otvorena; preglednici usporavaju tajmere u neaktivnim karticama, a zaključan telefon ne provjerava. Ne zamjenjuje uslugu nadzora na strani poslužitelja.
- Provjere nisam testirao na stvarnim postajama preko interneta; automatizirani testovi koristili su simuliranu mrežu.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku. Sama datoteka ne treba internet; provjerama je, naravno, potreban pristup nadziranim postajama.

## Licencija

MIT, kako je navedeno u datoteci; vidi `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

OUTPOST je monitor dostupnosti u jednoj datoteci, samo za preglednik (bez poslužitelja, računa i telemetrije). Svježa instalacija ne kontaktira ništa; samo ispituje postaje koje dodate (zahtjev HEAD no-cors plus /favicon.ico). Izborno, prema zadanim postavkama isključeno: upiti Cloudflare DNS-over-HTTPS i canary prema Googleu/Cloudflareu. „Kontakt” znači samo da je nešto odgovorilo; ne može čitati HTTP statusne kodove. Stanje se čuva u localStorageu; uvezene datoteke se provjeravaju. Licencija MIT.

## Povijest / Dnevnik promjena

- 2.1.0 — 2026-10-27: ploča s ograničenjima, test zvuka, 30-dnevna povijest dostupnosti, retci statusa/izvan mreže, `CHANGELOG.md`. Prije toga: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dodirne površine i minimalna veličina teksta; ispravljene dodirne površine i veličina teksta.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga

### 1.2.2 — 2026-10-22
- Provjera adresa: nekanonski zapisi IP-a (0x7f000001, 2130706433…) se odbijaju, a privatne, loopback, link-local ili intranetske adrese sada traže potvrdu prije ispitivanja; ista se provjera izvodi pri uvozu dnevnika.
- Izvorni okviri prompt()/confirm() zamijenjeni su pristupačnim, prevedenim dijalozima (bilješke, nova kategorija/potkategorija, brisanje, uvoz: zamjena ili spajanje).
- Napomena pokraj postavke obavijesti kaže da nadzor radi samo dok kartica ostaje otvorena.
- Mobilni uređaji: nema teksta ispod 12 px i dodirnih površina od najmanje 24 px (WCAG 2.5.8).

### 14. listopada 2026. (v1.1.0)
- Izvještaj o statusu (.md, .csv, ispis / PDF) i približno „Traži” (FFF.search), uključujući bilješke runbooka i bilješke epizoda.
- Sigurnosna kopija `.fff.json` putem zajedničkih modula (core, label, bundle, search); CSP politika ponovno izračunata (sažetak skripte); novi testovi: `tests/fff-r8.test.mjs`.

### 12. listopada 2026. (v1.0.0)
- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji

### 11. listopada 2026.
- Nevaljane adrese (s razmacima ili bez valjanog naziva hosta, npr. „not a url !!”) sada se odbijaju s „Not a valid URL” umjesto da se dodaju.
- Sadržaj je omotan u `<main>`: 0 povreda axe (landmark, region); pozadina sada pokriva punu visinu stranice.
- Polje „Traži”, prečac `F`, točne poruke provjere ispod polja za URL (tekst ostaje u polju pri odbijanju), stil ispisa; prečaci sada ignoriraju kombinacije s Ctrl/Alt/Cmd.
- CSP: `script-src` prema SHA-256 sažetku, bez `'unsafe-inline'`.

## Pokrivenost nadzora (2.2.0)

„Povijest dostupnosti (30 dana)” svake postaje sada prikazuje i koliko je vremena kartica bila otvorena (otkucaj (heartbeat) otprilike svake minute; razmak veći od 5 minuta započinje novi interval), uz upozorenje da se prekidi dok je kartica zatvorena ne bilježe. Brojanje počinje prvi put kad se otvori 2.2.0 (prošlost se ne može rekonstruirati), pohranjuje se u zasebnom ključu `outpost_watch_v1` (nije dio izvoza dnevnika), a redak se pojavljuje nakon najmanje sat vremena podataka. Postojeći postoci dostupnosti nisu promijenjeni; pokrivenost objašnjava koliko im se može vjerovati. Prijevodi novog teksta: RO i EN napisani, ostali automatski.
