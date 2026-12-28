# Montaż dla Aloes TV

Odpowiadaj po polsku. Kolejność pracy i polecenia: README.md.

## Styl
- Same twarde cięcia. Bez przejść, animacji, tekstu i efektów. Pomysł na efekt: najpierw zapytać.
- Bez muzyki w tle. Próbny podkład przez cały film został odrzucony.
- Kompilacja 15–20 minut, krótkie fragmenty z różnych gier, przeplatane.
- Zawsze intro z literą V z czcionki Lazer 84, w pierwszej minucie lub dwóch. Wyjście z intra płynnie odsłania następny klip.
- Mocne zakończenie.
- Cięcia na początkach i końcach zdań, pod puentę.

## Dźwięk
- Zawsze podbijać mikrofon tak jak w `skrypty/miks.js`. To brzmienie jest zatwierdzone, nie zmieniać wartości bez pytania.
- W powtórkach z dwiema ścieżkami: pierwsza to gra i koledzy z Discorda, druga to sam mikrofon. Sprawdzić, czy głosu nie ma też na pierwszej.
- Mikrofon do ok. -18,5 dB na aktywnych fragmentach (najwyżej +26 dB), gra do ok. -20,5 dB (najwyżej +18 dB) i -3 dB pod głosem.
- Przy jednej ścieżce ciche głosy da się podbić tylko razem z grą.

## Wybór klipów
- Przejrzeć obraz i transkrypcję, potem pokazać listę z czasami i cytatami do zatwierdzenia. Montaż dopiero po zgodzie.
- Klipy z pulpitem, prywatnymi rozmowami i ostrymi tekstami pokazać do decyzji, nie odrzucać po cichu.
- Transkrypcja bywa niedokładna. Mówić wprost, czego nie dało się ocenić ze słuchu.

## Pliki
- Nagrań źródłowych nie zmieniać, nie przenosić i nie usuwać.
- Do repo nie trafiają nagrania, transkrypcje, muzyka, zdjęcia ani `ustawienia.json`.

## DaVinci Resolve
- Darmowa wersja 21.1 nie pozwala sterować sobą skryptami, więc montaż oddaje się jako oś czasu OTIO.
- FCPXML gubi drugą ścieżkę dźwięku, a XML z Final Cut 7 robi z niej mono.
- W OTIO `rate` i `value` muszą mieć część ułamkową (`60.0`). Inaczej import kończy się bez komunikatu i bez osi.
- `Link Group ID` łączy obraz z dźwiękiem, `Source Track ID` 0 to gra, 1 to mikrofon.
- Poprawki użytkownika czytać z osi wyeksportowanej przez **File → Export → Timeline** jako OTIO.
