# Tysia Beauty — strona stylistki paznokci

One-page’owa strona marki **Tysia Beauty** (Martyna Stępień, @tysiaabeauty), zbudowana w React + Vite.
Treści, zdjęcia, oferta, regulamin i opinie pochodzą z profilu Instagram i jego wyróżnionych relacji.
Nie ma tu żadnych wymyślonych danych: brakujące informacje są opisane na liście TODO poniżej.

## Wymagania

- Node.js **20.19+** lub **22.12+** (wymóg Vite 8)
- npm

## Uruchomienie

```bash
npm install        # instalacja zależności
npm run dev        # serwer deweloperski → http://localhost:5173
npm run build      # wersja produkcyjna → folder dist/
npm run preview    # podgląd wersji produkcyjnej
npm run images     # ponowna optymalizacja zdjęć (patrz „Zdjęcia”)
```

> Jeśli `npm run build` zgłosi brak modułu `@rolldown/binding-…`, usuń `node_modules` i `package-lock.json`
> i uruchom `npm install` jeszcze raz (znany błąd npm z opcjonalnymi zależnościami).

## Struktura

```
public/
  images/            zoptymalizowane zdjęcia WebP (generowane: npm run images)
  favicon.svg, apple-touch-icon.png, og-image.jpg, robots.txt
source-images/       oryginały wybranych zdjęć (max 2000 px) — źródło dla npm run images
scripts/
  optimize-images.mjs  source-images → public/images (480/960/1440 px) + manifest
src/
  data/              ← TU EDYTUJESZ TREŚCI (patrz niżej)
  components/        Header, Lightbox, Accordion, RulesDialog, ResponsiveImage, Button, Reveal…
  sections/          Hero, About, Services, Gallery, Testimonials, Faq, Contact, Footer
  hooks/             blokada przewijania, aktywna sekcja w menu
  utils/             płynne przewijanie do sekcji
  styles/            tokens.css (kolory, fonty, odstępy), base.css (style globalne)
  assets/            miejsce na przyszłe grafiki importowane w kodzie
  App.jsx, main.jsx
```

Każda sekcja i komponent ma swój plik `*.module.css` (CSS Modules), a wspólne kolory i fonty są w
`src/styles/tokens.css`.

## Edycja treści — `src/data/`

| Plik | Co zawiera |
| --- | --- |
| `site.js` | nazwa, Instagram (profil + link do DM), lokalizacja, telefon, e-mail, godziny, płatność, menu |
| `content.js` | teksty sekcji: hero, „O mnie” (akapity, cytat, fakty), nagłówki sekcji, kontakt |
| `services.js` | usługi („Dla kogo?”, trwałość, **cena**, **czas**), notka o cenach, program poleceń |
| `gallery.js` | lista zdjęć galerii (kolejność, opis alt, podpis, kod posta IG) i metamorfoz |
| `testimonials.js` | opinie klientek |
| `faq.js` | pytania i odpowiedzi |
| `rules.js` | pełny regulamin wizyt (okno „Regulamin wizyt”) |
| `images.json` | generowany automatycznie — nie edytuj ręcznie |

Pola ustawione na `null` (np. `phone`, `openingHours`, `price`, `duration`, `street`) są na stronie
**ukryte**. Wystarczy je uzupełnić, a pojawią się automatycznie, np.:

```js
// src/data/services.js
{ id: 'hybryda', name: 'Hybryda', price: '100 zł', duration: 'ok. 1,5 h', … }

// src/data/site.js
phone: '+48 600 000 000',
openingHours: [{ days: 'Pon–Pt', hours: '9:00–18:00' }],
location: { …, street: 'ul. Przykładowa 1', postalCode: '59-160', … },
```

## Zdjęcia

1. Wrzuć plik JPG/PNG do `source-images/` — nazwa pliku będzie identyfikatorem (np. `french-mleczny.jpg`).
2. Uruchom `npm run images` — powstaną warianty WebP w `public/images/` i wpis w `src/data/images.json`.
3. Dopisz zdjęcie w `src/data/gallery.js`: `{ name: 'french-mleczny', alt: '…', caption: '…', post: 'KOD_POSTA' }`.

Wszystkie zdjęcia są przechowywane lokalnie — strona nie zależy od dostępności Instagrama.
Mapa Google ładuje się dopiero po kliknięciu „Pokaż mapę” (bez zapytań do Google przy wejściu na stronę).

## Funkcje

- przyklejony nagłówek z podświetleniem aktywnej sekcji, menu mobilne (Esc zamyka)
- płynne przewijanie do sekcji z przeniesieniem fokusu
- galeria masonry (oryginalne proporcje) z „Pokaż więcej” i lightboxem:
  strzałki ← →, Esc, kliknięcie poza zdjęciem, przycisk zamknięcia, przesunięcie palcem, link do posta
- metamorfozy „przed i po” w osobnym podglądzie
- FAQ jako akordeon, pełny regulamin w oknie dialogowym
- przyciski „Umów wizytę” otwierają bezpośrednio wiadomość prywatną na Instagramie (`ig.me/m/tysiaabeauty`)
- delikatne animacje pojawiania się (wyłączone przy `prefers-reduced-motion`)
- SEO: tytuł, opis, Open Graph, dane strukturalne `NailSalon`, `lang="pl"`, robots.txt
- dostępność: link „Przejdź do treści”, widoczny fokus, aria-* w menu/akordeonie/lightboxie, alt dla zdjęć

## Wdrożenie

`npm run build` tworzy statyczny folder `dist/`, który można wrzucić na dowolny hosting
(Cloudflare Pages, Netlify, Vercel, GitHub Pages, zwykły serwer). Jeśli strona będzie w podkatalogu,
ustaw `base` w `vite.config.js`. Po wyborze domeny uzupełnij `canonical`, `og:image` (pełny adres) i sitemapę.

## Źródła treści

- **Oferta** — karuzela „OFERTA” (post z 21.04.2026): Hybryda, Żel na naturalnej płytce, Manicure,
  Przedłużanie, Uzupełnienie, Korekta.
- **O mnie** — grafika „O mnie” (22.04.2026), opis rolki z 20.11.2026, bio profilu.
- **Regulamin / FAQ** — wyróżniona relacja „Regulamin”.
- **Opinie** — wyróżniona relacja „Opinie” (dosłowne fragmenty, bez emoji).
- **Metamorfozy** — wyróżniona relacja „Metamorfozy”.
- **Moje miejsce** — kadry z relacji „My place” (bez nałożonych napisów).
- **Program poleceń** — post z 24.09.2026.
- Grafiki „O mnie”, „Oferta”, „Opinie” i „Regulamin” z Instagrama mają w tle zdjęcia modelek (różne osoby),
  a nie Martyny, więc **nie zostały użyte** jako jej zdjęcia.

## TODO — informacje do uzupełnienia

- [ ] **Cennik** — nie jest opublikowany na profilu. W relacji „Lifestyle” widać tylko ręcznie pisany,
      ucięty szkic cen, więc go nie użyto. Uzupełnij `price` w `services.js`.
- [ ] **Czas trwania usług** — brak danych (`duration` w `services.js`).
- [ ] **Dokładny adres** (ulica, numer, kod) — profil podaje tylko Radwanice / Kłebanowice.
      Po uzupełnieniu `street` i `postalCode` mapa pokaże dokładne miejsce.
- [ ] **Godziny pracy** — brak na profilu (`openingHours`).
- [ ] **Telefon / e-mail** — brak na profilu; rezerwacje tylko przez DM.
- [ ] **Program poleceń −20%** — potwierdzić, czy nadal obowiązuje (`referral.enabled` w `services.js`).
- [ ] **Zdjęcie Martyny** (opcjonalnie) — sekcja „O mnie” pokazuje obecnie zdjęcie paznokci z liliami.
      Aby dodać portret: plik do `source-images/`, `npm run images`, nazwa w `about.image` w `content.js`.
- [ ] **Zgoda** Martyny na publikację zdjęć, opinii i treści na stronie.
- [ ] Domena: `canonical`, absolutny `og:image`, `sitemap.xml`, wpis w Google Search Console.
- [ ] Jeśli dojdzie analityka lub inne skrypty zewnętrzne — polityka prywatności / informacja o cookies.
