# Baggrund og intro — overblik

Hvad der er nyt, hvad det erstatter, og hvor det gælder. Kun den visuelle baggrund — indholdsteksten på intro-siderne er uændret.

## Status lige nu

| Del | Status |
|---|---|
| Beige flade + vandret tone | Klar i `style.css` |
| EK-logo (komplet cirkel) | Klar i `vandmaerke.svg` |
| Placering nederst til højre (~60 % synligt) | Klar |
| Ringen drejer (8 min pr. omløb) | Klar |
| Logo toner ud (1 min, så væk) | Klar |
| Officielle EK-bogstaver | Klar |
| Udrulning til alle `style.css`-sider | Allerede via `body` i `style.css` |
| Preview uden tekst | `baggrund.html` |

## Hvad erstatter hvad

### Farve og flade

| Før | Nu |
|---|---|
| `#FFF6E6` / `#FFFBF4` (ældre beige) | `#FFF8EE` |
| Ens farve uden bevægelse | Svag vandret tone, der driver hen over siden på 12 min |
| Tone midt på siden (for skarp) | Blødere bånd: `#FFF8EE` → `#F7EFD9` → `#F0E4C4` → tilbage |

### Logo / vandmærke

| Før | Nu |
|---|---|
| Clippet cirkel (stoppede midtvejs) | Fuld cirkel (to tynde ringe) |
| Fade/gradient hen over bogstaverne | Ens farve på hele logoet |
| EK-bogstaver fra PowerPoint-eksport | Officielle stier fra `RGB_EK_logo_Focus blue.svg` |
| CSS `background-image` på `body` / `body.ek-bg`, ofte beskåret | Ét lag via `body::before`, større, nederst til højre |
| Ingen udtoning over tid | Opacity 1 → 0 på 60 sekunder, derefter usynligt |
| Ingen / ustabil rotation | Ringen + fugle drejer; EK står stille (`480s` = 8 min) |

### Tekniske filer

| Før | Nu | Rolle |
|---|---|---|
| Gammel `vandmaerke.svg` (klippet, evt. gradient) | Ny `vandmaerke.svg` | Selve logoet (SVG) |
| `body.ek-bg { … }` kun på nogle sider | `body` + `body::before` i `style.css` | Gælder alle sider med `style.css` |
| — | `baggrund.html` | Ren forhåndsvisning uden kort/tekst |
| — | `baggrund.png` | Stillbillede (kun til tjek, bruges ikke på siderne) |

## Hvor det gælder

| Type | Eksempler | Får ny baggrund? |
|---|---|---|
| Intro / info (havde før `ek-bg`) | `0_intro`, `0_indhold`, `0_uge`, `0_datoer`, `0_eksamen`, `0_ai`, `0_quiz` | Ja |
| Øvrige kursussider med `style.css` | `1_intro`, uge-akt/tema, OLA-intros m.fl. (~99 HTML) | Ja — samme `body`-regel |
| Video / særlige sider uden `style.css` | `fin_video`, `tpet`, `video5`, `custom_video` | Nej (egne mørke baggrunde) |
| Preview | `baggrund.html` | Ja (egen kopi af reglerne til tjek) |

Klassen `ek-bg` står stadig på de 7 gamle sider, men den gør ikke noget længere. Baggrunden styres af `body` i `style.css`.

## Nye elementer (det du ser)

| Element | Hvad det gør | Tid / størrelse |
|---|---|---|
| Beige grundfarve | Bund under alt | `#FFF8EE` |
| Vandret tone | Lidt liv i fladen, diskret | 12 min pr. gennemløb |
| EK-cirkel | Vandmærke nederst til højre | Ca. 109 vw, ~60 % inde i billedet |
| Rotation | Kun ring + fugle + «ERHVERVSAKADEMI» | 8 min pr. omløb |
| Fade-out | Hele logoet forsvinder | 1 min, derefter væk |
| EK-bogstaver | Står stille midt i cirklen | Officielt monogram |

## Hvad der *ikke* er ændret

| Del | Bemærkning |
|---|---|
| Tekst på intro-siderne | Samme indhold |
| Kort, timeline, links | Samme layout |
| Moodle-rum / datoer | Ikke berørt af denne baggrund |
| Live `sem1-f27.tepedu.dk` | Opdateres først ved deploy |

## Hurtig tjekliste

| Tjek | Fil / URL |
|---|---|
| Kun baggrund | `http://127.0.0.1:8765/baggrund.html` |
| Intro med indhold | `http://127.0.0.1:8765/0_intro.html` |
| Logo-fil | `vandmaerke.svg` |
| CSS | `style.css` (`body` + `body::before`) |
