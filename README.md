# Pladesmeden Bjergby

Webapp (PWA) til kunder hos Pladesmeden Bjergby: https://pladesmeden-bjergby.dk/. Ren HTML/CSS/JS – ingen build-trin.

- **Bestil tid**: formularen sendes med billeder til værkstedets mail gennem værkstedets egen Gmail. Det klarer det lille Google-program `google/bestilling.gs`, som ligger i værkstedets Google-konto. Adressen står som `bestilAdresse` i `config.js`. Opsætning: `google/VEJLEDNING.md`.
- **Reserve**: tømmes `bestilAdresse`, sendes bestillinger gennem FormSubmit (formsubmit.co), som har været ustabil.
- **Oplysning til kunden**: under Send-knappen står, hvilken tjeneste bestillingen går gennem. Teksten skifter selv med `bestilAdresse`.
- **Spamfilter**: det skjulte felt `_honey` fanger robotter.
- **Firma og CVR**: valgfrie felter i bestillingen. CVR skal være 8 cifre og kommer kun med i mailen, hvis det er udfyldt.
- **Billeder**: kunden kan tilføje op til 6 billeder (gøres mindre automatisk, maks 10 MB i alt).
- **Hjemmeskærm**: knap der installerer appen (Android) eller viser en vejledning med pil mod browserens knap (iPhone/iPad).
- **Ring til os**: ringer direkte op.
- **Find vej**: åbner GPS-vejvisning i Apple Kort eller Google Maps (og viser kort og afstand, hvis koordinater er sat).

## Ret oplysninger

Alt om værkstedet (telefon, mail, adresse, åbningstider, ydelser) står i `config.js`.
Hæv `VERSION` i `sw.js`, når filer ændres.

## Kør lokalt

```bash
python3 -m http.server 8791
```

Åbn http://localhost:8791.

## Læg på iPhone

Åbn https://pladesmeden-bjergby.dk/ i Safari og vælg Del → "Føj til hjemmeskærm".

## Domæne

Appen ligger på GitHub Pages med domænet pladesmeden-bjergby.dk (filen `CNAME` må ikke slettes). Domænet er købt hos Simply.com i værkstedets navn. DNS hos Simply: fire A-records til GitHub (185.199.108.153, .109, .110 og .111) og `www` som CNAME til `schmidtdk73.github.io`. Den gamle adresse på github.io sender videre til domænet.

Https er slået til ("Enforce HTTPS"), og GitHub fornyer selv certifikatet. Hænger det, så åbn Settings → Pages i browseren, og lad DNS-kontrollen køre færdig. Fjern ikke domænet.

## Ikoner

`swift tools/make_icons.swift <logo-fil>` laver `icons/icon-*.png` ud fra bilen i logoet.

## QR-kode

`qr/pladesmeden-qr.png` peger på appen. Logoet sidder i midten. Lav en ny med `swift tools/make_qr.swift <adresse> qr/pladesmeden-qr.png icons/logo.png`.

`qr/pladesmeden-a4.pdf` er en plakat i A4 med samme kode, klar til print. Ny adresse i koden sættes ind i begge sider med `swift tools/opdater_qr_sider.swift <adresse> qr/a4.html qr/mail.html`. Teksten rettes i `qr/a4.html`, som åbnes i Chrome og gemmes som PDF (telefonnummeret hentes fra `config.js`, men adressen gør ikke).

`qr/pladesmeden-mail.png` er samme kode som billede til mails (lavet ud fra `qr/mail.html`). Skriv altid linket til appen i selve mailen også, for man kan ikke scanne koden på den telefon, man læser mailen på.
