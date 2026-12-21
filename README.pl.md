# OUTPOST

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna (kontrole testowane tylko w symulowanej sieci). **Offline:** aplikacja i jej dziennik działają offline; sprawdzanie stacji wymaga internetu (opcjonalnie: Cloudflare DNS-over-HTTPS i Canary, domyślnie wyłączone).

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

Posterunek nasłuchowy dla Twoich witryn: monitor dostępności w jednym pliku HTML, który działa wyłącznie w przeglądarce.

**Aplikacja online:** https://chiuta.github.io/OUTPOST/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

OUTPOST sprawdza z Twojej przeglądarki, czy dodane przez Ciebie witryny „odpowiadają”, przechowuje historię kontroli i przestojów oraz pokazuje stan każdej stacji („Kontakt”, „Cisza”, „Słaby sygnał”). Nie ma serwera, konta ani telemetrii; lista stacji i dziennik pozostają w `localStorage` Twojej przeglądarki. Przy pierwszym otwarciu lista jest pusta (jednym kliknięciem możesz dodać trzy przykładowe stacje).

Interfejs aplikacji jest dostępny w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU).

## Funkcje

Zweryfikowane w kodzie i, gdzie to możliwe, w testach automatycznych (headless Chromium, symulowana sieć):
- Dodawanie stacji (URL, etykieta, kategoria, podkategoria, serwer), grupowanie według kategorii lub serwera, sortowanie (kondycja, opóźnienie, nazwa, ostatnie), filtr „tylko problemy”.
- „Nasłuchuj teraz” + „Automatyczne nasłuchiwanie” (30 s … 30 min), limit czasu 5–30 s, „Potwierdź po” 1–3 kontrolach, zanim stacja zostanie pokazana jako „Cisza”.
- Trzy sygnały: żądanie `HEAD` z `mode: no-cors`, sonda `favicon.ico` z origin oraz, opcjonalnie (domyślnie wyłączone), rozwiązywanie DNS przez Cloudflare DNS-over-HTTPS.
- Epizody przestojów (początek, koniec, czas trwania, notatka), orientacyjna prognoza „zwykle wraca w ciągu…”, 30-dniowy budżet względem celu dostępności (uptime), wskaźnik „Kondycja”.
- Okna konserwacji (30 min … „dopóki nie zamknę”), notatki do stacji w stylu runbooka, powtarzane przypomnienie, godziny ciszy, dźwięk i powiadomienia przeglądarki przy zmianie.
- Opcjonalny „Canary” (domyślnie wyłączony): sprawdza google.com i cloudflare.com, aby odróżnić problem Twojego własnego połączenia od problemu stacji.
- Eksport/import dziennika (JSON), „Udostępnij stronę statusu” (statyczna migawka HTML), znaczek SVG dla każdej stacji, synchronizacja między kartami, podsumowanie „Podczas Twojej nieobecności”.
- Pole „Szukaj”: filtruje listę według nazwy, URL, kategorii, podkategorii lub serwera (od 1.1.0 także przybliżone, również w notatkach), z wyraźnym komunikatem, gdy nie ma dopasowań.
- Walidacja z dokładnymi komunikatami pod polem URL (spacje, nieobsługiwany schemat, nieprawidłowy host); to, co wpisałeś, zostaje w polu, jeśli adres zostanie odrzucony lub jest duplikatem.
- Styl wydruku: przy drukowaniu zostają tylko stacje, bez elementów sterujących.
- Skróty: `/` (pole dodawania), `F` (pole „Szukaj”; Esc je czyści), `L` (nasłuchuj teraz), `E` (eksport); nie uruchamiają się przy wciśniętym Ctrl/Alt/Cmd (Ctrl+F pozostaje przeglądarki).
- **Publiczna strona statusu (2.0.0):** „Publiczna strona statusu (30 dni)” generuje statyczny plik HTML bez skryptów z rygorystycznym CSP: stan ogólny, dzienne paski z 30 dni dla każdej stacji (UTC), 30-dniową dostępność (uptime) i listę incydentów, a także wiersz SHA-256. Opcje: ukryj adresy URL, dołącz notatki do incydentów (domyślnie wyłączone). To migawka i sama się nie aktualizuje.
- **Metryki Prometheus i alert o wolnej odpowiedzi (2.0.0):** „Metryki (Prometheus)” pobierają plik `.prom` w formacie tekstowym (do użycia z textfile collector); „Alert o wolnej odpowiedzi” ostrzega lokalnie (komunikat, dźwięk, powiadomienie) po dwóch kolejnych odczytach powyżej limitu oraz gdy wartość wróci poniżej niego.
- **Ograniczenia podane w aplikacji (2.1.0):** widoczny panel „Ograniczenia monitorowania w przeglądarce”, otwarty, dopóki lista jest pusta (zwinięty, gdy pojawią się stacje): monitorowanie działa tylko przy otwartej karcie (zamknięta karta, zablokowany telefon lub spowolnione zegary w tle = brak kontroli); CORS sprawia, że odpowiedź to „coś odpowiedziało”, a nie status HTTP; „Cisza” może być problemem lokalnym; i, co ważne, **wartości procentowe dostępności (uptime) obejmują cały czas od dodania stacji, a okresy z zamkniętą kartą liczą się jako „działa” (z wyjątkiem już otwartego przestoju), więc mogą zawyżać dostępność**. Krótka uwaga pojawia się także obok „Automatycznego nasłuchiwania”, gdy jest włączone.
- **Test dźwięku (2.1.0):** przycisk „Przetestuj dźwięk” odtwarza niski ton („Cisza”), a następnie wysoki ton („Kontakt”), ignorując godziny ciszy. Dźwięk i powiadomienia przy zmianie istniały już wcześniej.
- **Historia dostępności (2.1.0):** każda stacja ma zwijaną „Historię dostępności (30 dni)” z jednym paskiem na dzień UTC (zielony = brak przestoju, bursztynowy ≥ 95%, czerwony < 95%, szary = nie monitorowano) oraz 30-dniowym procentem, obliczone z tych samych epizodów przestojów co publiczna strona statusu. Stan otwarte/zamknięte jest zachowywany po odświeżeniu.

## Nowe funkcje (1.1.0)

- **Raport statusu**: „Raport (.md)” i „Raport (.csv)” eksportują tabelę stacji (stan, opóźnienie, dostępność z 24 h / 7 dni / 30 dni liczona w czasie, ostatnia kontrola), incydenty z ostatnich 30 dni wraz z ich notatkami oraz notatki runbooka; „Drukuj raport” przygotowuje arkusz do druku / PDF. Raport **nie zawiera adresów IP**. Pola CSV, które mogłyby zostać zinterpretowane jako formuły arkusza kalkulacyjnego, są neutralizowane apostrofem.
- **Tolerancyjne „Szukaj”**: oprócz dotychczasowego dosłownego dopasowania szuka też w przybliżeniu (literówki, diakrytyki ignorowane) oraz w notatkach runbooka i notatkach epizodów.
- Kopia zapasowa `.fff.json` (wspólny moduł „fff-kit”, lokalny, bez sieci): otwierana z okna dialogowego, które pojawia się po kliknięciu wersji w stopce (eksport, eksport szyfrowany hasłem, import z potwierdzeniem, usunięcie danych aplikacji). Kopia zawiera klucz `outpost_state_v1`, więc **obejmuje rozwiązane adresy IP**: traktuj ją jako prywatną lub eksportuj ją zaszyfrowaną.
- Interfejs jest dostępny w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU); tłumaczenia są automatyczne i nie zostały zweryfikowane przez native speakerów.

## Instrukcja użytkownika

1. Otwórz stronę. Na początku lista jest pusta; naciśnij „Dodaj 3 przykładowe stacje”, aby zobaczyć, jak to wygląda, lub wpisz URL w „Dodaj stację” i naciśnij „Dodaj stację”.
2. Naciśnij „Nasłuchuj teraz” (lub wybierz „Automatyczne nasłuchiwanie”). Każda stacja otrzymuje stan: „Kontakt” (coś odpowiedziało), „Cisza” (brak odpowiedzi), „Słaby sygnał” (sprzeczne sygnały).
3. Otwórz „Jak działa nasłuchiwanie” w stopce, aby zobaczyć wyjaśnienie sygnałów.
4. Użyj „Eksportuj dziennik”, aby zrobić kopię zapasową, oraz „Importuj dziennik”, aby przenieść listę do innej przeglądarki/urządzenia (przy imporcie możesz zastąpić lub scalić).
5. „Udostępnij stronę statusu” pobiera statyczny plik HTML, bez skryptu, który możesz wgrać gdziekolwiek.
6. Aby włączyć sygnał DNS lub „canary”, zaznacz je w panelu sterowania (poniżej opisano, co jest wysyłane i do kogo).

## Prywatność i sieć

- **Pamięć lokalna:** `localStorage`, klucz `outpost_state_v1` (stacje, historia, epizody, notatki, ustawienia, ostatnie rozwiązane adresy IP). Jeśli pamięć jest zablokowana, aplikacja pokazuje ostrzeżenie i działa tylko w bieżącej sesji.
- **Z jakimi witrynami się łączy:** przy pierwszym otwarciu z żadną. Po dodaniu stacji Twoja przeglądarka wysyła do każdej stacji jedno żądanie `HEAD` i jedno o `/favicon.ico`; stacja widzi Twój adres IP, jak przy każdym odwiedzającym.
- **Opcjonalnie, domyślnie wyłączone:** „Sygnał DNS” wysyła nazwę każdego hosta do `cloudflare-dns.com`; „Canary” łączy się z `www.google.com` i `www.cloudflare.com` po każdej serii kontroli. Jeśli je włączysz, te strony trzecie otrzymują Twój adres IP oraz (w przypadku DNS) nazwy monitorowanych hostów.
- Nie są ładowane żadne skrypty, czcionki ani obrazy z innych domen. Strona ma politykę CSP (`Content-Security-Policy`): skrypt jest dozwolony wyłącznie na podstawie skrótu SHA-256 skryptu w pliku (bez `'unsafe-inline'` dla skryptów).
- Uprawnienia są żądane tylko po ich zaznaczeniu: powiadomienia (po zaznaczeniu „Powiadamiaj o zmianie”), dźwięk (Web Audio).
- Wyeksportowany plik (`outpost-log-*.json`) zawiera Twoją listę stacji, notatki i ostatnie adresy IP: traktuj go jako prywatny.

## Ograniczenia i ostrzeżenia

- **„Kontakt” oznacza tylko, że coś odpowiedziało na poziomie sieci.** Z poziomu przeglądarki nie można odczytać kodu HTTP: strona błędu (404, 500, 502) lub strona konserwacji nadal pojawia się jako „Kontakt”. „Cisza” może też oznaczać, że problem leży po Twojej stronie (sieć, VPN, blokujące rozszerzenie, zapora), a nie po stronie witryny.
- Nie sprawdza zawartości strony, certyfikatu TLS ani wygaśnięcia domeny.
- Strona serwowana przez HTTPS (jak GitHub Pages) nie może sprawdzać stacji `http://` (mieszana zawartość blokowana przez przeglądarkę): są one oznaczane jako „Niezarejestrowana” z wyjaśnieniem, a nie jako „Cisza”. Dla stacji HTTP otwórz plik lokalnie (`file://`).
- Monitorowanie działa tylko przy otwartej karcie; przeglądarki spowalniają zegary w nieaktywnych kartach, a zablokowany telefon nie sprawdza. Nie zastępuje usługi monitorowania po stronie serwera.
- Nie testowałem kontroli na prawdziwych stacjach przez internet; testy automatyczne używały symulowanej sieci.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce. Sam plik nie potrzebuje internetu; kontrole oczywiście wymagają dostępu do monitorowanych stacji.

## Licencja

MIT, zgodnie z deklaracją w pliku; zob. `LICENSE`.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

OUTPOST to monitor dostępności w jednym pliku, wyłącznie w przeglądarce (bez serwera, bez konta, bez telemetrii). Świeża instalacja z niczym się nie łączy; sprawdza tylko stacje, które dodasz (żądanie HEAD no-cors plus /favicon.ico). Opcjonalnie, domyślnie wyłączone: zapytania Cloudflare DNS-over-HTTPS oraz canary Google/Cloudflare. „Kontakt” oznacza tylko, że coś odpowiedziało; nie potrafi odczytać kodów statusu HTTP. Stan jest przechowywany w localStorage; importowane pliki są walidowane. Licencja MIT.

## Historia / Dziennik zmian

- 2.1.0 — 2026-10-27: panel ograniczeń, test dźwięku, 30-dniowa historia dostępności, wiersze statusu/offline, `CHANGELOG.md`. Wcześniej: v2.0.0.

### 1.2.4 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

### 1.2.3 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.2 — 2026-10-22
- Walidacja adresów: niekanoniczne zapisy IP (0x7f000001, 2130706433…) są odrzucane, a adresy prywatne, loopback, link-local lub intranetowe wymagają teraz potwierdzenia przed sprawdzeniem; ta sama kontrola działa przy imporcie dziennika.
- Natywne okna prompt()/confirm() zastąpiono dostępnymi, przetłumaczonymi oknami dialogowymi (notatki, nowa kategoria/podkategoria, czyszczenie, import: zastąp lub scal).
- Uwaga obok ustawienia powiadomień informuje, że monitorowanie działa tylko, dopóki karta pozostaje otwarta.
- Mobilnie: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

### 14 października 2026 (v1.1.0)
- Raport statusu (.md, .csv, druk / PDF) i przybliżone „Szukaj” (FFF.search), także w notatkach runbooka i notatkach epizodów.
- Kopia zapasowa `.fff.json` przez wspólne moduły (core, label, bundle, search); polityka CSP przeliczona (skrót skryptu); nowe testy: `tests/fff-r8.test.mjs`.

### 12 października 2026 (v1.0.0)
- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są pokazywane w aplikacji

### 11 października 2026
- Nieprawidłowe adresy (ze spacjami lub bez prawidłowej nazwy hosta, np. „not a url !!”) są teraz odrzucane z komunikatem „Not a valid URL” zamiast być dodawane.
- Zawartość jest opakowana w `<main>`: 0 naruszeń axe (landmark, region); tło pokrywa teraz pełną wysokość strony.
- Pole „Szukaj”, skrót `F`, dokładne komunikaty walidacji pod polem URL (tekst zostaje w polu przy odrzuceniu), styl wydruku; skróty ignorują teraz kombinacje z Ctrl/Alt/Cmd.
- CSP: `script-src` według skrótu SHA-256, bez `'unsafe-inline'`.

## Pokrycie monitorowania (2.2.0)

„Historia dostępności (30 dni)” każdej stacji pokazuje teraz także, jak długo karta była otwarta (puls (heartbeat) mniej więcej co minutę; przerwa dłuższa niż 5 minut rozpoczyna nowy przedział), wraz z ostrzeżeniem, że przestoje przy zamkniętej karcie nie są rejestrowane. Liczenie rozpoczyna się przy pierwszym otwarciu wersji 2.2.0 (przeszłości nie da się odtworzyć), jest zapisywane w osobnym kluczu `outpost_watch_v1` (nie jest częścią eksportu dziennika), a wiersz pojawia się po co najmniej godzinie danych. Dotychczasowe wartości procentowe dostępności pozostają bez zmian; pokrycie wyjaśnia, na ile można im ufać. Tłumaczenia nowego tekstu: RO i EN napisane, pozostałe automatyczne.
