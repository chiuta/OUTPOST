# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní (kontroly testovány pouze v simulované síti). **Offline:** aplikace a její záznam fungují offline; kontrola stanic vyžaduje internet (volitelně: Cloudflare DNS-over-HTTPS a Canary, ve výchozím stavu vypnuté).

Jazyky rozhraní: **rumunština, angličtina, francouzština, italština, španělština, portugalština (PT), němčina, maďarština**

Poslechová stanice pro vaše weby: monitor dostupnosti v jediném souboru HTML, který běží pouze v prohlížeči.

**Živá aplikace:** https://chiuta.github.io/OUTPOST/

![Snímek obrazovky](screenshot.en.png)

## Co to je

OUTPOST z vašeho prohlížeče kontroluje, zda weby, které přidáte, „odpovídají“, uchovává historii kontrol a výpadků a u každé stanice zobrazuje stav („Kontakt“, „Ticho“, „Slabý signál“). Neexistuje žádný server, účet ani telemetrie; seznam stanic a záznam zůstávají v `localStorage` vašeho prohlížeče. Při prvním otevření je seznam prázdný (jedním kliknutím můžete přidat tři ukázkové stanice).

Rozhraní aplikace má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU).

## Funkce

Ověřeno v kódu a, kde je to možné, v automatizovaných testech (headless Chromium, simulovaná síť):
- Přidávání stanic (URL, štítek, kategorie, podkategorie, server), seskupení podle kategorie nebo serveru, řazení (zdraví, latence, název, nedávné), filtr „pouze problémy“.
- „Poslouchat nyní“ + „Automatické poslouchání“ (30 s … 30 min), časový limit 5–30 s, „Potvrdit po“ 1–3 kontrolách, než se stanice zobrazí jako „Ticho“.
- Tři signály: požadavek `HEAD` s `mode: no-cors`, zkouška `favicon.ico` z původu a volitelně (ve výchozím stavu vypnuto) překlad DNS přes Cloudflare DNS-over-HTTPS.
- Epizody výpadků (začátek, konec, doba trvání, poznámka), orientační předpověď „obvykle se vrátí do…“, 30denní rozpočet vůči cíli dostupnosti (uptime), skóre „Zdraví“.
- Okna údržby (30 min … „dokud je nezavřu“), poznámky ke stanicím ve stylu runbooku, opakované připomenutí, tichá doba, zvuk a oznámení prohlížeče při změně.
- Volitelný „Canary“ (ve výchozím stavu vypnutý): kontroluje google.com a cloudflare.com, aby rozlišil problém vašeho vlastního připojení od problému stanic.
- Export/import záznamu (JSON), „Sdílet stránku stavu“ (statický HTML snímek), SVG odznak pro každou stanici, synchronizace mezi kartami, souhrn „Zatímco jste byli pryč“.
- Pole „Hledat“: filtruje seznam podle názvu, URL, kategorie, podkategorie nebo serveru (od 1.1.0 také přibližně, včetně poznámek), s výslovnou zprávou, když nejsou žádné shody.
- Validace s přesnými zprávami pod polem URL (mezery, nepodporované schéma, neplatný hostitel); to, co jste napsali, zůstane v poli, pokud je adresa odmítnuta nebo duplicitní.
- Styl pro tisk: při tisku zůstanou jen stanice, bez ovládacích prvků.
- Zkratky: `/` (pole pro přidání), `F` (pole „Hledat“; Esc jej vymaže), `L` (poslouchat nyní), `E` (export); nespouštějí se při stisknutém Ctrl/Alt/Cmd (Ctrl+F zůstává prohlížeči).
- **Veřejná stránka stavu (2.0.0):** „Veřejná stránka stavu (30 dní)“ vygeneruje statický soubor HTML bez skriptů s přísnou CSP: celkový stav, denní pruhy za 30 dní pro každou stanici (UTC), 30denní dostupnost (uptime) a seznam incidentů, plus řádek SHA-256. Možnosti: skrýt URL, zahrnout poznámky k incidentům (ve výchozím stavu vypnuto). Jde o snímek a sám se neaktualizuje.
- **Metriky Prometheus a upozornění na pomalost (2.0.0):** „Metriky (Prometheus)“ stáhnou textový soubor `.prom` (použitelný s textfile collectorem); „Upozornění na pomalost“ varuje lokálně (zpráva, zvuk, oznámení) po dvou po sobě jdoucích měřeních nad limitem a když se hodnota vrátí pod něj.
- **Omezení uvedená v aplikaci (2.1.0):** viditelný panel „Omezení monitorování v prohlížeči“, otevřený, dokud je seznam prázdný (sbalený, jakmile stanice existují): monitorování funguje jen při otevřené kartě (zavřená karta, zamčený telefon nebo zpomalené časovače na pozadí = žádné kontroly); CORS způsobuje, že odpověď je „něco odpovědělo“, nikoli stav HTTP; „Ticho“ může být místní problém; a hlavně **procenta dostupnosti (uptime) pokrývají celou dobu od přidání stanice a období se zavřenou kartou se počítají jako „v provozu“ (kromě již otevřeného výpadku), takže mohou dostupnost nadhodnocovat**. Krátká poznámka se také zobrazí vedle „Automatického poslouchání“, když je zapnuté.
- **Test zvuku (2.1.0):** tlačítko „Vyzkoušet zvuk“ přehraje nízký tón („Ticho“) a poté vysoký tón („Kontakt“), bez ohledu na tichou dobu. Zvuk a oznámení při změně již existovaly.
- **Historie dostupnosti (2.1.0):** každá stanice má sbalitelnou „Historii dostupnosti (30 dní)“ s jedním pruhem na den UTC (zelená = bez výpadku, jantarová ≥ 95 %, červená < 95 %, šedá = nesledováno) a 30denním procentem, vypočtenými ze stejných epizod výpadků jako veřejná stránka stavu. Stav otevřeno/zavřeno se zachovává i po obnovení.

## Nové funkce (1.1.0)

- **Zpráva o stavu**: „Zpráva (.md)“ a „Zpráva (.csv)“ exportují tabulku stanic (stav, latence, dostupnost za 24 h / 7 dní / 30 dní počítaná v čase, poslední kontrola), incidenty za posledních 30 dní s jejich poznámkami a poznámky runbooku; „Vytisknout zprávu“ připraví list k tisku / PDF. Zpráva **neobsahuje IP adresy**. Pole CSV, která by mohla být interpretována jako vzorce tabulkového procesoru, jsou neutralizována apostrofem.
- **Tolerantní „Hledat“**: kromě dřívější doslovné shody hledá také přibližně (překlepy, diakritika se ignoruje) a také v poznámkách runbooku a v poznámkách epizod.
- Záloha `.fff.json` (sdílený modul „fff-kit“, lokální, bez sítě): otevírá se z dialogu, který se objeví po kliknutí na verzi v patičce (export, export zašifrovaný heslem, import s potvrzením, smazání dat aplikace). Záloha obsahuje klíč `outpost_state_v1`, takže **zahrnuje přeložené IP adresy**: považujte ji za soukromou nebo ji exportujte zašifrovanou.
- Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU); překlady jsou automatické a nebyly ověřeny rodilými mluvčími.

## Uživatelská příručka

1. Otevřete stránku. Zpočátku je seznam prázdný; stiskněte „Přidat 3 ukázkové stanice“, abyste viděli, jak to vypadá, nebo zadejte URL do „Přidat stanici“ a stiskněte „Přidat stanici“.
2. Stiskněte „Poslouchat nyní“ (nebo zvolte „Automatické poslouchání“). Každá stanice dostane stav: „Kontakt“ (něco odpovědělo), „Ticho“ (žádná odpověď), „Slabý signál“ (protichůdné signály).
3. Otevřete „Jak poslouchání funguje“ v patičce, kde najdete vysvětlení signálů.
4. Použijte „Exportovat záznam“ pro zálohu a „Importovat záznam“ pro přenos seznamu do jiného prohlížeče/zařízení (při importu můžete nahradit nebo sloučit).
5. „Sdílet stránku stavu“ stáhne statický soubor HTML bez skriptu, který můžete nahrát kamkoli.
6. Chcete-li zapnout signál DNS nebo „canary“, zaškrtněte je v ovládacím panelu (co se odesílá a komu, viz níže).

## Soukromí a síť

- **Místní úložiště:** `localStorage`, klíč `outpost_state_v1` (stanice, historie, epizody, poznámky, nastavení, poslední přeložené IP adresy). Pokud je úložiště zablokováno, aplikace zobrazí upozornění a funguje jen pro aktuální relaci.
- **K jakým webům se připojuje:** při prvním otevření k žádnému. Po přidání stanic váš prohlížeč pošle každé stanici jeden požadavek `HEAD` a jeden na `/favicon.ico`; stanice vidí vaši IP adresu, jako u každého návštěvníka.
- **Volitelné, ve výchozím stavu vypnuté:** „Signál DNS“ odesílá název každého hostitele na `cloudflare-dns.com`; „Canary“ kontaktuje `www.google.com` a `www.cloudflare.com` po každé sérii kontrol. Pokud je zapnete, tyto třetí strany obdrží vaši IP adresu a (u DNS) názvy sledovaných hostitelů.
- Nenačítají se žádné skripty, písma ani obrázky z jiných domén. Stránka má politiku CSP (`Content-Security-Policy`): skript je povolen pouze na základě hash SHA-256 skriptu v souboru (žádné `'unsafe-inline'` pro skripty).
- Oprávnění se žádají jen tehdy, když je zaškrtnete: oznámení (při zaškrtnutí „Oznamovat změnu“), zvuk (Web Audio).
- Exportovaný soubor (`outpost-log-*.json`) obsahuje váš seznam stanic, poznámky a poslední IP adresy: považujte jej za soukromý.

## Omezení a upozornění

- **„Kontakt“ znamená pouze to, že něco odpovědělo na síťové úrovni.** Z prohlížeče nelze přečíst kód HTTP: chybová stránka (404, 500, 502) nebo stránka o údržbě se i tak zobrazí jako „Kontakt“. „Ticho“ může také znamenat, že problém je na vaší straně (síť, VPN, blokující rozšíření, firewall), nikoli na straně webu.
- Nekontroluje obsah stránky, certifikát TLS ani expiraci domény.
- Stránka poskytovaná přes HTTPS (například GitHub Pages) nemůže kontrolovat stanice `http://` (smíšený obsah blokuje prohlížeč): ty jsou označeny jako „Nezaznamenáno“ s vysvětlením, nikoli jako „Ticho“. Pro stanice HTTP otevřete soubor lokálně (`file://`).
- Monitorování funguje jen při otevřené kartě; prohlížeče zpomalují časovače na neaktivních kartách a zamčený telefon nekontroluje. Nenahrazuje službu monitorování na straně serveru.
- Kontroly jsem netestoval na skutečných stanicích přes internet; automatizované testy používaly simulovanou síť.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči. Samotný soubor internet nepotřebuje; kontroly samozřejmě potřebují přístup ke sledovaným stanicím.

## Licence

MIT, jak je uvedeno v souboru; viz `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

OUTPOST je monitor dostupnosti v jediném souboru, pouze pro prohlížeč (bez serveru, bez účtu, bez telemetrie). Čerstvá instalace nekontaktuje nic; pouze testuje stanice, které přidáte (požadavek HEAD no-cors plus /favicon.ico). Volitelně, ve výchozím stavu vypnuto: dotazy Cloudflare DNS-over-HTTPS a canary Google/Cloudflare. „Kontakt“ znamená pouze to, že něco odpovědělo; nedokáže číst stavové kódy HTTP. Stav je uložen v localStorage; importované soubory jsou validovány. Licence MIT.

## Historie / Seznam změn

- 2.1.0 — 2026-10-27: panel omezení, test zvuku, 30denní historie dostupnosti, řádky stavu/offline, `CHANGELOG.md`. Dříve: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; opraveny dotykové cíle a velikost textu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.2 — 2026-10-22
- Validace adres: nekanonické zápisy IP (0x7f000001, 2130706433…) jsou odmítnuty a soukromé, loopback, link-local nebo intranetové adresy nyní před otestováním vyžadují potvrzení; stejná kontrola probíhá při importu záznamu.
- Nativní okna prompt()/confirm() byla nahrazena přístupnými, přeloženými dialogy (poznámky, nová kategorie/podkategorie, vymazání, import: nahradit nebo sloučit).
- Poznámka vedle nastavení oznámení uvádí, že monitorování běží, jen dokud zůstává karta otevřená.
- Mobil: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

### 14. října 2026 (v1.1.0)
- Zpráva o stavu (.md, .csv, tisk / PDF) a přibližné „Hledat“ (FFF.search), včetně poznámek runbooku a poznámek epizod.
- Záloha `.fff.json` přes sdílené moduly (core, label, bundle, search); politika CSP přepočítána (hash skriptu); nové testy: `tests/fff-r8.test.mjs`.

### 12. října 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci

### 11. října 2026
- Neplatné adresy (s mezerami nebo bez platného názvu hostitele, např. „not a url !!“) jsou nyní odmítnuty s „Not a valid URL“ místo přidání.
- Obsah je zabalen do `<main>`: 0 porušení axe (landmark, region); pozadí nyní pokrývá celou výšku stránky.
- Pole „Hledat“, zkratka `F`, přesné validační zprávy pod polem URL (text zůstane v poli při odmítnutí), styl pro tisk; zkratky nyní ignorují kombinace s Ctrl/Alt/Cmd.
- CSP: `script-src` podle hash SHA-256, bez `'unsafe-inline'`.

## Pokrytí monitorování (2.2.0)

„Historie dostupnosti (30 dní)“ každé stanice nyní ukazuje také, jak dlouho byla karta otevřená (puls (heartbeat) zhruba každou minutu; mezera delší než 5 minut zahájí nový interval), s upozorněním, že výpadky při zavřené kartě nejsou zaznamenány. Počítání začíná při prvním otevření verze 2.2.0 (minulost nelze rekonstruovat), ukládá se do samostatného klíče `outpost_watch_v1` (není součástí exportu záznamu) a řádek se zobrazí po alespoň jedné hodině dat. Stávající procenta dostupnosti se nemění; pokrytí vysvětluje, nakolik jim lze věřit. Překlady nového textu: RO a EN napsány, ostatní automatické.
