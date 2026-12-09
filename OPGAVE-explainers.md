# Opgave: Find og gør explainers færdige

Du arbejder på Thomas Petersens Mac. Skriv på dansk. Commit ikke, medmindre du bliver bedt om det.

## Mål

Find de explainers, Google Anti-Gravity (Neon) var i gang med, og gør det færdige, der kan gøres sikkert. Overskriv ikke noget, der allerede er færdigt.

Én explainer er allerede lavet som film og skulle lægges på Vimeo. Den skal ind som første punkt i Introprogram på Moodle kursus 64, lige under intro-headeren. Derudover skal der laves fire explainers ud fra fire navngivne intro-videoer på https://sem1-f27.tepedu.dk/intro-vaerktoejer.html. Find dem. Sig ærligt, hvis de ikke findes som filer.

## Hvor du skal lede

- Anti-Gravity-data: `/Users/thomaspetersen/.gemini/antigravity` (samtaler og brain). Det er log, ikke kilden der skal flyttes.
- Produktionsstudiet: `/Users/thomaspetersen/GIT/3d_grafik` på grenen main.
- Repoet: `/Users/thomaspetersen/GIT/sem1-f27.tepedu.dk`
- Den færdige interaktive explainer: mappen `explainer/` og siden https://sem1-f27.tepedu.dk/explainer/?student=1
- Ældre side: `f27/explainers/uge-flow.html`

Det her er allerede fundet. Brug det. Led efter mere, før du konkluderer.

Den film, der skulle på Vimeo:

- Færdig MP4, 103 MB, ca. 2:12, 30. nov. kl. 08.38: `/Users/thomaspetersen/GIT/3d_grafik/public/netflix/ek-intro-explainer.mp4`
- Afspiller: `public/video-intro.html` (localhost:5173)
- Animationskilde: `public/netflix-intro.html`
- Tale og billeder: `public/netflix/audio/` og `public/netflix/assets/`
- Scripts: `scripts/render_netflix_mp4.mjs`, `build_netflix_audio.py`, `build_v2_audio.py`, `build_v3_audio.py`, `upload_vimeo.py`, `sync_subtitles.py`
- En ældre kopi i Downloads (100 MB, kl. 06.06) skal ikke bruges.
- Filmen er ikke lagt på Vimeo. Anti-Gravity ventede på et tjek og løb tør for tokens, da Thomas spurgte, om den var på Vimeo, og om de øvrige explainers var i gang.

Den interaktive Vox-explainer på sem1-f27.tepedu.dk/explainer/ er allerede publiceret. Kilden ligger også i `3d_grafik/src/voxExplainer.js`. Den må ikke overskrives. Små ikke-committede ændringer i den fil fjerner Kialo og TrivselsBarometer. Kopiér dem ikke ind.

## De fire explainers — kilder

Afsnittet «4. De 5 korte intro-videoer» på https://sem1-f27.tepedu.dk/intro-vaerktoejer.html har fem videoer. De fire, der skal laves til explainers, er disse. Brug titlerne og linkene. Skriv ikke «de eksisterende videoer».

1. **Strukturen på studiet.** Asynkron undervisning, ugestruktur, aktiviteter, temaprojekt og faste deadlines. https://cphbusiness.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=4e6f8af0-a7f7-4810-8ff9-b336007ffca8
2. **Kontakten med underviserne.** LiveLearning i Zoom, kamera, vejledning, feedback og 1-til-1 kontakt. https://cphbusiness.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=f1e3802f-cb54-449b-b581-b33300911e7e
3. **Strukturen på Moodle.** Tiles, afleveringsmapper, Information og OLA. https://cphbusiness.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?id=79cf788c-fd0c-482b-bfa5-b336008ce707
4. **Team og teamsamarbejde.** Studiegruppen, møder og trivsel. https://cphbusiness.cloud.panopto.eu/Panopto/Pages/Viewer.aspx?tid=3bb498a2-5798-402b-b132-b46a00a39f09

Den femte video i samme afsnit, **Formalia, OLA og eksamen** (https://sem1.tepedu.dk/video/video5), er ikke en af de fire explainer-kilder. Den bliver stående som link.

## Vimeo og Moodle

Når filmen er den rigtige (versionen på 103 MB):

1. Læg den på Vimeo som unlisted (kun link, ikke offentlig). Token ligger i `~/.config/vimeo/access_token`. Scriptet er `/Users/thomaspetersen/Desktop/diverse_cursor/vimeo_upload_all.py` eller `3d_grafik/scripts/upload_vimeo.py`. Spørg ikke om lov til selve uploadet.
2. Sæt den ind på Moodle kursus 64, sektion Introprogram, id 1469: https://online.cphbusiness.dk/course/section.php?id=1469
3. Den skal være første aktivitet lige under punktet «Introprogram header» (modul 12251). De andre punkter i sektionen rykker én plads ned. Slet dem ikke, og byt ikke om på dem.
4. Kursus 46 må ikke rettes.
5. Skift ikke linket `explainer/?student=1` ud, medmindre Thomas har sagt ja til at erstatte den interaktive explainer. Filmen er et nyt første punkt, ikke en overskrivning af den eksisterende explainer.

## De øvrige explainers

De fire kilder står ovenfor: Strukturen på studiet, Kontakten med underviserne, Strukturen på Moodle, og Team og teamsamarbejde. Rapportér for hver:

- Hvad den skulle være.
- Hvor filerne ligger.
- Hvor langt den er: kun kladde, lyd, renderet MP4, eller lagt på Vimeo.
- Om du kan gøre den færdig her.

Gør kun det færdige, der er tydeligt og sikkert. Hvis en explainer kun findes som en sætning i en Anti-Gravity-samtale og ikke som filer, så sig det. Find ikke på indhold. Anti-Gravitys Neon-pipeline (Gemini, billedgenerering, deres Skill-ZIP) er ikke til stede her. Du kan rendere og uploade det, der allerede ligger som HTML, lyd og MP4 i 3d_grafik. Du kan ikke genskabe en Neon-kørsel, der aldrig blev gemt.

## Rør ikke

- `trivsel.js`, `trivsel-demo.html`, `trivsel-overblik.html`, `netlify/functions/trivsel.mjs`
- TrivselsBarometeret på Moodle
- `f27/quiz` og quiz-moderniseringen
- `netlify.toml`
- `OPGAVE-quiz-modernisering.md` og `OPGAVE-trivselsbarometer-moodle.md`

## Når du er færdig

Skriv hvad hver explainer var, hvor langt den var, hvad du ændrede, og Vimeo-linket hvis filmen blev lagt op. Sig også, hvad du ikke kunne gøre færdigt, og hvorfor.
