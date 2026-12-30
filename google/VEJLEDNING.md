# Send bestillinger gennem værkstedets Gmail

Det skal kun gøres én gang og er nemmest på en computer. Bagefter trykker kunderne bare **Send**, og bestillingen lander i værkstedets indbakke med billeder.

Knapperne hos Google kan være på dansk eller engelsk. Det engelske navn står i parentes.

## 1. Log ind
1. Åbn et privat vindue i browseren, så du ikke bruger en forkert konto.
2. Gå til https://script.google.com, og log ind som **pladesmeden.bjergby@gmail.com**.

## 2. Sæt programmet ind
1. Tryk **Nyt projekt** (New project).
2. Tryk på navnet øverst, og kald projektet **Pladesmeden bestilling**.
3. Åbn [programmet](https://github.com/SchmidtDK73/pladesmed-app/blob/main/google/bestilling.gs), og tryk på kopier-ikonet over teksten (Copy raw file).
4. Gå tilbage til Google. Slet det, der står i feltet, og sæt det kopierede ind.
5. Tryk på **Gem** (diskette-ikonet).

## 3. Giv tilladelse, og send en prøve
1. Vælg **proev** i listen øverst, og tryk **Kør** (Run).
2. Tryk **Gennemgå tilladelser** (Review permissions), og vælg værkstedets konto.
3. Google skriver, at appen ikke er bekræftet. Det er normalt, for det er jeres eget program. Tryk **Avanceret** (Advanced) og derefter **Gå til Pladesmeden bestilling** (Go to …).
4. Tilladelsen skal kun handle om at **sende mail** som jer. Tryk **Tillad** (Allow).
5. Se efter en prøvemail i værkstedets indbakke. Kig også i spam.

## 4. Gør det klar til appen
1. Tryk **Implementer** (Deploy) øverst til højre, og vælg **Ny implementering** (New deployment).
2. Tryk på tandhjulet, og vælg **Webapp** (Web app).
3. **Udfør som** (Execute as): **Mig** (Me).
4. **Hvem har adgang** (Who has access): **Alle** (Anyone). Vælg ikke "Alle med en Google-konto", for så skal kunderne logge ind.
5. Tryk **Implementer** (Deploy).
6. Kopiér adressen under **Webapp**. Den begynder med `https://script.google.com/macros/s/` og slutter med `/exec`.

## 5. Send adressen til Claude
Skriv adressen i samtalen. Så sættes den ind i `config.js` under `bestilAdresse`, prøves af og udgives. Send aldrig jeres kodeord.

## Godt at vide
- Skift af kodeord til kontoen ændrer ikke noget, men fjernes tilladelsen på Google-kontoen, stopper bestillingerne.
- Rettes programmet senere, så vælg **Implementer → Administrer implementeringer → blyanten → Ny version**. Så er adressen den samme.
