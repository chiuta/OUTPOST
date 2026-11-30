# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultimo renovatum:** 2026-11-22

**Status:** stabilis (probationes in sola rete simulata factae sunt). **Sine rete:** applicatio eiusque acta sine rete operantur; stationes explorare rete interretiali eget (ad libitum: Cloudflare DNS-over-HTTPS et Canary, ex ante constituto inactiva).

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Specula auscultandi pro locis tuis: monitor attingibilitatis in uno fasciculo HTML, qui in solo navigatro operatur.

**Applicatio viva:** https://chiuta.github.io/OUTPOST/

![Imago scaenae](screenshot.en.png)

## Quid sit

OUTPOST e navigatro tuo explorat num loci, quos addis, "respondeant", historiam explorationum et interruptionum servat, et statum cuiusque stationis ostendit ("Contactus", "Silentium", "Languidum"). Nullus est servator, ratio, aut telemetria; index stationum et acta in `localStorage` navigatri tui manent. Primo aperto index vacuus est (tres stationes exempli gratia uno ictu addere potes).

Interfacies applicationis 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU).

## Facultates

In codice et, ubi fieri potest, in probationibus automaticis (Chromium sine capite, rete simulata) comprobatae:
- Stationes addere (URL, titulus, categoria, subcategoria, servator), secundum categoriam vel servatorem coniungere, ordinare (valetudo, latentia, nomen, recentes), colum "solae quaestiones".
- "Nunc ausculta" + "Auscultatio automatica" (30 s … 30 min), terminus temporis 5–30 s, "Confirma post" 1–3 explorationes antequam statio ut "Silentium" ostendatur.
- Tria signa: petitio `HEAD` cum `mode: no-cors`, experimentum `favicon.ico` ab origine et, ad libitum (ex ante constituto inactivum), resolutio DNS per Cloudflare DNS-over-HTTPS.
- Episodia interruptionum (initium, finis, duratio, nota), praedictio indicativa "plerumque intra… redit", ratio triginta dierum contra metam praesentiae, aestimatio "Valetudo".
- Fenestrae curationis (30 min … "donec claudam"), notae stilo runbook pro statione, monitio repetita, horae quietae, sonus et notificationes navigatri cum mutatio fit.
- "Canary" ad libitum (ex ante constituto inactivum): google.com et cloudflare.com explorat ut quaestionem tuae coniunctionis a quaestione stationum distinguat.
- Acta exportare/importare (JSON), "Paginam status communicare" (instantaneum HTML statica), insigne SVG pro statione, synchronizatio inter tabulas, summarium "Dum aberas".
- Campus "Inveni": indicem secundum nomen, URL, categoriam, subcategoriam vel servatorem colat (a 1.1.0 etiam approximate, in notis quoque), cum nuntio manifesto cum nulla congruunt.
- Validatio cum nuntiis accuratis sub campo URL (spatia, schema non sustentatum, hospes invalidus); quod scripsisti in campo manet si inscriptio reicitur vel duplicatur.
- Stilus impressionis: in imprimendo solae stationes manent, sine instrumentis regendi.
- Compendia: `/` (campus addendi), `F` (campus "Inveni"; Esc eum purgat), `L` (nunc ausculta), `E` (exporta); non excitantur cum Ctrl/Alt/Cmd premuntur (Ctrl+F navigatri manet).
- **Pagina status publica (2.0.0):** "Pagina status publica (30 dies)" fasciculum HTML staticum, sine scriptis, cum CSP stricta generat: status generalis, virgae cotidianae triginta dierum pro statione (UTC), praesentia triginta dierum et index incidentium, praeterea linea SHA-256. Optiones: URL occultare, notas incidentium includere (ex ante constituto inactivum). Instantaneum est et per se non renovatur.
- **Metrica Prometheus et monitio tarditatis (2.0.0):** "Metrica (Prometheus)" fasciculum `.prom` in forma textus deponit (cum textfile collector utilem); "Monitio tarditatis" localiter monet (toast, sonus, notificatio) post duas lectiones continuas supra limitem et cum infra eum redit.
- **Limites in applicatione declarati (2.1.0):** tabula conspicua, "Limites monitionis in navigatro", aperta dum index vacuus est (complicata cum stationes exstant): monitio solum operatur dum tabula aperta est (tabula clausa, telephonum obseratum, vel horologia in fundo retardata = nullae explorationes); CORS facit ut responsum sit "aliquid respondit", non status HTTP; "Silentium" potest esse quaestio localis; et, quod magni momenti est, **percentes praesentiae totum tempus ab statione addita comprehendunt, et tempora cum tabula clausa ut "operans" numerantur (praeter interruptionem iam apertam), itaque praesentiam exaggerare possunt**. Nota brevis iuxta "Auscultatio automatica" apparet cum activa est.
- **Probatio soni (2.1.0):** bulla "Proba sonum" tonum gravem ("Silentium") deinde tonum acutum ("Contactus") reddit, horas quietas neglegens. Sonus et notificationes in mutatione iam exstabant.
- **Historia praesentiae (2.1.0):** quaeque statio "Historiam praesentiae (30 dies)" complicabilem habet cum una virga per diem UTC (viridis = sine interruptione, electrinus ≥ 95%, ruber < 95%, cinereus = non monitus) et percentem triginta dierum, ex isdem episodiis interruptionum computatum quibus pagina status publica utitur. Status apertus/clausus per renovationes servatur.

## Facultates novae (1.1.0)

- **Relatio status**: "Relatio (.md)" et "Relatio (.csv)" tabulam stationum exportant (status, latentia, praesentia per 24 h / 7 dies / 30 dies per tempus computata, ultima exploratio), incidentia ultimorum 30 dierum cum notis suis, et notas runbook; "Imprime relationem" paginam ad imprimendum / PDF parat. Relatio **inscriptiones IP non continet**. Campi CSV, qui ut formulae tabularum interpretari possent, apostropho neutrantur.
- **"Inveni" tolerans**: praeter veterem congruentiam ad litteram, approximate quaerit (errores scribendi, signa diacritica neglecta) et in notis runbook et notis episodiorum quoque.
- Exemplar subsidiarium `.fff.json` (modulus communis "fff-kit", localis, sine rete): aperitur ex dialogo qui apparet cum versio in pede paginae premitur (exportatio, exportatio cum tessera cryptata, importatio cum confirmatione, deletio datorum applicationis). Exemplar clavem `outpost_state_v1` includit, itaque **inscriptiones IP resolutas includit**: tractetur ut privatum vel cryptatum exportetur.
- Interfacies 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU); versiones automaticae sunt et a loquentibus nativis non comprobatae.

## Manuale usoris

1. Aperi paginam. Initio index vacuus est; preme "Adde 3 stationes exempli gratia" ut videas quomodo appareat, vel scribe URL in "Adde stationem" et preme "Adde stationem".
2. Preme "Nunc ausculta" (vel elige "Auscultatio automatica"). Quaeque statio statum accipit: "Contactus" (aliquid respondit), "Silentium" (nullum responsum), "Languidum" (signa repugnantia).
3. Aperi "Quomodo auscultatio operetur" in pede paginae ad signa explicanda.
4. Utere "Exporta acta" ad exemplar subsidiarium et "Importa acta" ad indicem in alium navigatrum/instrumentum transferendum (in importando substituere vel coniungere potes).
5. "Communica paginam status" fasciculum HTML staticum, sine scripto, deponit, quem ubique imponere potes.
6. Ut signum DNS vel "canary" activetur, in tabula regendi eas nota (vide infra quid et cui mittatur).

## Secretum et rete

- **Repositio localis:** `localStorage`, clavis `outpost_state_v1` (stationes, historia, episodia, notae, optiones, ultimae inscriptiones IP resolutae). Si repositio obstructa est, applicatio admonitionem ostendit et solum pro sessione praesenti operatur.
- **Ad quos locos coniungitur:** primo aperto, ad nullum. Postquam stationes addis, navigator tuus cuique stationi unam petitionem `HEAD` et unam pro `/favicon.ico` mittit; statio inscriptionem IP tuam videt, ut in quolibet visitatore.
- **Ad libitum, ex ante constituto inactiva:** "Signum DNS" nomen cuiusque hospitis ad `cloudflare-dns.com` mittit; "Canary" `www.google.com` et `www.cloudflare.com` post quamque seriem explorationum contingit. Si ea actives, hae tertiae partes inscriptionem IP tuam et (pro DNS) nomina hospitum monitorum accipiunt.
- Nulla scripta, formae litterarum, aut imagines ex aliis dominiis onerantur. Pagina consilium CSP (`Content-Security-Policy`) habet: scriptum solum permittitur ex SHA-256 hash scripti in fasciculo (sine `'unsafe-inline'` pro scriptis).
- Permissiones solum petuntur cum eas notas: notificationes (cum "Notifica in mutatione" notas), sonus (Web Audio).
- Fasciculus exportatus (`outpost-log-*.json`) indicem stationum tuarum, notas et ultimas IP continet: tractetur ut privatus.

## Limites et admonitiones

- **"Contactus" tantum significat aliquid in gradu retis respondisse.** Ex navigatro codex HTTP legi non potest: pagina erroris (404, 500, 502) vel pagina curationis adhuc ut "Contactus" apparet. "Silentium" etiam significare potest quaestionem a parte tua esse (rete, VPN, extensio obstruens, firewall), non loci.
- Contentum paginae, certificatum TLS, aut exitum dominii non explorat.
- Pagina per HTTPS praebita (ut GitHub Pages) stationes `http://` explorare non potest (contentum mixtum a navigatro obstructum): hae "Non inscriptum" cum explicatione notantur, non "Silentium". Fasciculum localiter aperi (`file://`) pro stationibus HTTP.
- Monitio solum operatur dum tabula aperta est; navigatra horologia in tabulis inactivis retardant, et telephonum obseratum non explorat. Servitium monitionis in servatore non substituit.
- Explorationes in stationibus veris per interrete non probavi; probationes automaticae rete simulata usae sunt.

## Localiter / sine rete currere

Deponere `index.html` et in navigatro aperire. Fasciculus ipse rete non eget; explorationes, scilicet, aditu ad stationes monitas egent.

## Licentia

MIT, ut in fasciculo declaratur; vide `LICENSE`.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

OUTPOST est monitor attingibilitatis in uno fasciculo, in solo navigatro (sine servatore, sine ratione, sine telemetria). Nova installatio nihil contingit; solum stationes quas addis experitur (petitio HEAD no-cors et /favicon.ico). Ad libitum, ex ante constituto inactiva: quaestiones Cloudflare DNS-over-HTTPS et canary Google/Cloudflare. "Contactus" tantum significat aliquid respondisse; codices status HTTP legere non potest. Status in localStorage habitat; fasciculi importati validantur. Licentia MIT.

## Historia / Acta mutationum

- 2.1.0 — 2026-10-27: tabula limitum, probatio soni, historia praesentiae triginta dierum, lineae status/sine rete, `CHANGELOG.md`. Antea: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: scopi tactus et magnitudo textus minima; scopi tactus et magnitudo textus correcti.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking

### 1.2.2 — 2026-10-22
- Validatio inscriptionum: notationes IP non canonicae (0x7f000001, 2130706433…) reiciuntur, et inscriptiones privatae, loopback, link-local vel intranet nunc confirmationem petunt antequam experiantur; eadem exploratio in importandis actis fit.
- Fenestrae nativae prompt()/confirm() dialogis accessibilibus et translatis substitutae sunt (notae, nova categoria/subcategoria, purgatio, importatio: substitue vel coniunge).
- Nota iuxta optionem notificationum dicit monitionem solum operari dum tabula aperta manet.
- Mobile: nullus textus infra 12 px et scopi tactus saltem 24 px (WCAG 2.5.8).

### 14 Octobris 2026 (v1.1.0)
- Relatio status (.md, .csv, impressio / PDF) et "Inveni" approximatum (FFF.search), in notis runbook et notis episodiorum quoque.
- Exemplar subsidiarium `.fff.json` per modulos communes (core, label, bundle, search); consilium CSP recomputatum (hash scripti); novae probationes: `tests/fff-r8.test.mjs`.

### 12 Octobris 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur

### 11 Octobris 2026
- Inscriptiones invalidae (cum spatiis vel sine nomine hospitis valido, e.g. "not a url !!") nunc reiciuntur cum "URL invalidus" pro eo ut adderentur.
- Contentum in `<main>` involutum est: 0 violationes axe (landmark, region); fundus nunc totam altitudinem paginae tegit.
- Campus "Inveni", compendium `F`, nuntii validationis accurati sub campo URL (textus in campo manet cum reicitur), stilus impressionis; compendia nunc coniunctiones cum Ctrl/Alt/Cmd neglegunt.
- CSP: `script-src` per hash SHA-256, sine `'unsafe-inline'`.

## Ambitus monitionis (2.2.0)

"Historia praesentiae (30 dies)" cuiusque stationis nunc etiam ostendit quantum temporis tabula aperta fuerit (pulsus circiter quoque minuto; intervallum supra 5 minuta novum spatium incipit), cum admonitione interruptiones dum tabula clausa est non registrari. Numeratio incipit primo cum 2.2.0 aperitur (praeteritum reconstrui non potest), in clave separata `outpost_watch_v1` servatur (pars exportationis actorum non est), et linea post saltem unam horam datorum apparet. Percentes praesentiae exstantes non mutantur; ambitus explicat quantum eis fidendum sit. Versiones novi textus: RO et EN scriptae, ceterae automaticae.
