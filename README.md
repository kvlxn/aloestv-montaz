# aloestv-montaz
Konfiguracja claude pod styl nauczony z klipów aloes tv

Skrypty do montażu kompilacji z powtórek Radeon ReLive: same twarde cięcia, podbity mikrofon, intro z V i oś czasu do DaVinci Resolve. Ustalenia o stylu są w [CLAUDE.md](CLAUDE.md), Claude Code czyta ten plik sam.

W repo są tylko skrypty i notatki. Nagrania, muzyka, czcionka, transkrypcje i gotowe filmy są w `.gitignore`.

## Czego potrzeba
- Node.js 22 (nic się nie doinstalowuje przez npm)
- ffmpeg i ffprobe
- czcionka Lazer 84 do intra
- [whisper.cpp](https://github.com/ggml-org/whisper.cpp) z modelem `large-v3-turbo` do przepisywania rozmów
- DaVinci Resolve, wystarczy darmowy (sprawdzone na 21.1)

Skopiuj `ustawienia.przyklad.json` jako `ustawienia.json` i wpisz swoje ścieżki. Ten plik zostaje na dysku.

## Kolejność

| Krok | Polecenie | Co powstaje w folderze roboczym |
|---|---|---|
| 1 | `node skrypty/1-podglady.js "D:/klipy"` | `lista.txt`, arkusze klatek, dźwięk z obu ścieżek |
| 2 | whisper na `w1/*.wav` i `w2/*.wav`, potem `node skrypty/2-rozmowy.js` | `rozmowy.txt` z podziałem na mikrofon i resztę |
| 3 | wpisz wybrane fragmenty do `ciecia_surowe.txt`, potem `node skrypty/3-ciecia.js` | `ciecia.txt`, cięcia dosunięte do ciszy |
| 4 | `node skrypty/intro/buduj.js` | intro (wystarczy raz) |
| 5 | `node skrypty/4-dzwiek.js` | miks każdego klipu |
| 6 | `node skrypty/5-film.js` | gotowy film 1440p, 60 kl./s |
| 7 | `node skrypty/6-resolve.js` | folder z klipami i `os.otio` |

Whisper, uruchomiony w `w1` i w `w2`:

```
whisper-cli -m ggml-large-v3-turbo-q5_0.bin -l pl -bs 5 -mc 0 -sns -np -osrt *.wav
```

Wzory plików `ciecia_surowe.txt` i `nazwy.txt` są w folderze `przyklad`. Zapis `001 12.5 40` to nagranie 001 od 12,5 do 40 sekundy. `INTRO` wstawia intro, a następny klip wyłania się z jego światła.

Nagrania źródłowe są tylko odczytywane. Kroki 6 i 7 nie nadpisują istniejącego filmu ani osi czasu.

## Resolve
**File → Import → Timeline** i `os.otio`. Folderu `klipy` nie przenoś, bo Resolve zgubi pliki.
