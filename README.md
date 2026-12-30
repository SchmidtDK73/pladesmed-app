# Pladesmeden Bjergby

Webapp (PWA) til kunder hos Pladesmeden Bjergby. Ren HTML/CSS/JS – ingen build-trin.

- **Bestil tid**: formularen sendes direkte til værkstedets mail via FormSubmit (formsubmit.co), med billeder vedhæftet. Første gang skal værkstedet klikke på aktiveringslinket i mailen fra FormSubmit.
- **Skift til værkstedets Gmail**: `google/bestilling.gs` er et lille Google-program, der sender bestillingen fra værkstedets egen konto. Følg `google/VEJLEDNING.md`, og sæt adressen ind som `bestilAdresse` i `config.js`. Er feltet tomt, bruges FormSubmit. Teksten til kunden skifter selv.
- **Oplysning til kunden**: under Send-knappen står, at bestillingen går gennem FormSubmit, og hvor længe den gemmes. Ret teksten, hvis tjenesten skiftes.
- **Spamfilter**: det skjulte felt `_honey` fanger robotter. FormSubmits "jeg er ikke en robot"-trin (`_captcha`) er slået fra, fordi det ikke er afprøvet, om billeder kommer med igennem det.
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

Appen ligger på GitHub Pages. Åbn adressen i Safari og vælg Del → "Føj til hjemmeskærm".

## Ikoner

`swift tools/make_icons.swift <logo-fil>` laver `icons/icon-*.png` ud fra bilen i logoet.

## QR-kode

`qr/pladesmeden-qr.png` peger på appen. Logoet sidder i midten. Lav en ny med `swift tools/make_qr.swift <adresse> qr/pladesmeden-qr.png icons/logo.png`.
