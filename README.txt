============================================================
  DaroArt — strona portfolio (instrukcja)
============================================================

Folder zawiera kompletną, gotową stronę WWW.
Strona jest statyczna (HTML/CSS/JS) — działa po dwukliku w plik
index.html i można ją opublikować na dowolnym hostingu.

------------------------------------------------------------
1. JAK OTWORZYĆ / PODEJRZEĆ
------------------------------------------------------------
- Kliknij dwukrotnie plik:  index.html
- Otworzy się w przeglądarce. To wszystko.

------------------------------------------------------------
2. FORMULARZ "WYŚLIJ ZAPYTANIE" (e-mail)
------------------------------------------------------------
Formularz korzysta z darmowej usługi FormSubmit.co — nie wymaga
żadnego serwera ani logowania.

WAŻNE — pierwsze uruchomienie (jednorazowo):
  1) Opublikuj stronę w internecie (patrz pkt 4) LUB wyślij jedno
     testowe zapytanie przez formularz.
  2) FormSubmit wyśle na adres maklermym@gmail.com e-mail z linkiem
     aktywacyjnym ("Activate Form"). Kliknij go raz.
  3) Od tej chwili każde zapytanie z formularza trafi na Twój e-mail.

Uwaga: na dysku lokalnym (file://) wysyłka przez internet bywa
blokowana przez przeglądarkę — wtedy formularz automatycznie otworzy
program pocztowy z gotową treścią (tryb awaryjny "mailto").
Po opublikowaniu na hostingu działa już wysyłka w tle.

------------------------------------------------------------
3. CO TRZEBA UZUPEŁNIĆ / ZMIENIĆ
------------------------------------------------------------
Otwórz plik  index.html  w Notatniku i podmień:

  • TELEFON — wyszukaj:  +48 000 000 000   (3 miejsca: kontakt, stopka)
    oraz numer w linku  tel:+48000000000  — wpisz prawdziwy numer.

  • FACEBOOK / INSTAGRAM — w sekcji "Kontakt" są linki <a href="#" ...>
    (ikony Facebooka i Instagrama). Wpisz pełne adresy swoich profili,
    np. href="https://facebook.com/TwojProfil".

  • E-MAIL — obecnie ustawiony:  maklermym@gmail.com
    Jeśli chcesz inny, podmień go w:
      - index.html  (linki mailto: oraz pole action formularza)
      - js/main.js  (adres w funkcji wysyłki "formsubmit.co/ajax/...")

  • (Opcjonalnie) Aby ukryć e-mail w kodzie, w panelu FormSubmit
    możesz wygenerować losowy alias i wstawić go zamiast adresu.

------------------------------------------------------------
4. JAK OPUBLIKOWAĆ W INTERNECIE (za darmo)
------------------------------------------------------------
Najprostsze opcje (przeciągnij i upuść cały folder):
  • Netlify  -> https://app.netlify.com/drop
  • Cloudflare Pages, GitHub Pages, lub hosting z FTP.

Wgrywasz całą zawartość tego folderu (index.html musi być w głównym
katalogu). Domenę można podpiąć później.

------------------------------------------------------------
5. ZDJĘCIA
------------------------------------------------------------
Wszystkie zdjęcia są w  assets/img/  (zoptymalizowane pod web).
  - assets/img/brand/      logo + zdjęcie główne (hero)
  - assets/img/portfolio/  prace w drewnie
  - assets/img/szklo/      kieliszki, kufle, wzory napisów

Aby dodać nową pracę do galerii: wrzuć zdjęcie do
assets/img/portfolio/ i dopisz jeden wiersz w tablicy PORTFOLIO
na początku pliku  js/main.js  (skopiuj istniejący wiersz i zmień
nazwę pliku, tytuł oraz kategorię).

============================================================
