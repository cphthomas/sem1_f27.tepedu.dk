# Opgave: Modernisér quiz og Aktivitet Metode

Du arbejder i repoet `/Users/thomaspetersen/GIT/sem1-f27.tepedu.dk` (gren master). Kurset er Finansøkonom (online) 1. semester F27, Moodle kursus 64: https://online.cphbusiness.dk/course/view.php?id=64

Kurset er ikke aktivt endnu. Første undervisningsuge er 1. februar 2027.

## Mål

Gør quiz- og Aktivitet Metode-siderne moderne. Arbejdet ligger i mappen `f27/quiz`. Siderne skal have en ren intro, muse-over, skarpe hjørner, ét klik pr. svar og færre klik i alt.

Aktivitet 1 Metode er Uge 6. På Moodle hedder siden Aktivitet 1 Metode og ligger her: https://online.cphbusiness.dk/mod/quiz/view.php?id=10397 (sektion 1471). Introen hedder «Lær om metode». Den siger formål, quizzen «Hvordan skriver jeg det perfekte projekt», 4 timer, statistikbogen kapitel 32, «Besvar denne quiz», og at hvert spørgsmål viser det rigtige svar og en forklaring. Bedømmelsen er højeste karakter. Det der ser gammelt ud, er Moodles grå kasse, de understregede etiketter og kæden Start forsøg, Næste side, Afslut forsøg, Indsend og Bekræft.

De tre søskende-quizzer på samme uge er også Metode:

- Aktivitet 2 Metode: https://online.cphbusiness.dk/mod/quiz/view.php?id=10398
- Aktivitet 3 Metode: https://online.cphbusiness.dk/mod/quiz/view.php?id=10399
- Aktivitet 4 Metode: https://online.cphbusiness.dk/mod/quiz/view.php?id=10400

Mappen `f27/quiz` er tom, da opgaven skrives. Selve spørgsmålene til de tre intro-quizzer ligger i `0_quiz_uge.html`, `0_quiz_ola.html` og `0_quiz_eksamen.html`. De sider må ikke overskrives. Nye filer lægges i `f27/quiz`.

## Krav

- Ren intro. Ét tydeligt sted at starte. Ingen grå Moodle-kasse og ingen væg af understregede etiketter.
- Muse-over: kortet løfter sig lidt, farven skifter, skyggen skifter. Bevægelsen er kort.
- Skarpe hjørner. Ingen afrunding. Sæt `border-radius: 0` på elementerne.
- Ét klik pr. svar. Klikket gemmer svaret, viser med det samme om det er rigtigt, og går videre. Ingen ekstra Næste-knap.
- Færre klik i alt. Ingen kæde med Start forsøg, Næste side, Afslut forsøg, Indsend alle og Bekræft, hvor den kan undgås.
- Moderne, roligt udtryk i samme familie som TrivselsBarometeret: hvid flade, mørk tekst, petrol i toppen.

## Behold karakteren

Moodle skal blive motoren for Aktivitet Metode. Gennemførelse og højeste karakter skal stadig logges på den navngivne studerende. Slet ikke quizzen. Erstat den ikke med en fritstående HTML-side, der ikke sender forsøget ind i Moodle.

En lokal forhåndsvisning i `f27/quiz` er fin. Den officielle aktivitet på kursus 64 skal stadig være Moodle-quizzen.

## Filer

- `f27/quiz/` — her lægges de nye sider.
- Aktivitet 1 Metode, Uge 6, Moodle-id 10397, sektion 1471.
- Aktivitet 2–4 Metode, id 10398, 10399 og 10400.
- Spørgsmålsindhold til intro-quizzerne, kun som kilde: `0_quiz_uge.html`, `0_quiz_ola.html`, `0_quiz_eksamen.html`.

## Rør ikke

- `trivsel.js`
- `trivsel-demo.html`
- `trivsel-overblik.html`
- `netlify/functions/trivsel.mjs`
- `netlify.toml`
- TrivselsBarometeret på Moodle, herunder de skjulte Feedback-aktiviteter
- Netflix-videoen og mappen `video/netflix-intro`
- Alt under `/Users/thomaspetersen/GIT/3d_grafik`
- Kursus 46

## Når du er færdig

Skriv hvad du har ændret, hvilke filer, og hvad der er ændret på Moodle. Sig om karakteren stadig logges i quizzen. Commit ikke, medmindre du bliver bedt om det.
