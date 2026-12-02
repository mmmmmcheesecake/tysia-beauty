/**
 * Usługi — na podstawie karuzeli „OFERTA” na Instagramie (post z 21.04.2026).
 *
 * `price` i `duration` są puste, bo cennik nie został opublikowany na profilu.
 * Po uzupełnieniu (np. price: '120 zł', duration: 'ok. 2 h') pojawią się na stronie.
 */
export const services = [
  {
    id: 'hybryda',
    name: 'Hybryda',
    description: 'Delikatny, estetyczny efekt na krótkich, naturalnych paznokciach.',
    forWhom: [
      'lubisz krótkie, naturalne paznokcie',
      'cenisz delikatny i estetyczny efekt',
      'nie masz czasu na częste poprawki',
      'zwykły lakier szybko się u Ciebie ściera',
    ],
    durability: 'do 2–3 tygodni',
    price: null,
    duration: null,
  },
  {
    id: 'zel-na-naturalnej-plytce',
    name: 'Żel na naturalnej płytce',
    description: 'Wzmocnienie własnych paznokci — bez przedłużania.',
    forWhom: [
      'chcesz wzmocnić swoje paznokcie bez przedłużania',
      'masz miękką, łamliwą płytkę',
      'masz swoje długie, naturalne paznokcie i chcesz je zabezpieczyć',
      'chcesz lekko nadbudować kształt paznokcia',
    ],
    durability: 'ok. 3–4 tygodni',
    price: null,
    duration: null,
  },
  {
    id: 'manicure',
    name: 'Manicure',
    description: 'Zadbane dłonie i skórki, bez malowania paznokci.',
    forWhom: [
      'nie chcesz malować paznokci, a jednocześnie chcesz o nie zadbać',
      'chcesz mieć idealne skórki',
      'chcesz zadbać nie tylko o paznokcie, ale też o całe dłonie',
    ],
    durability: null,
    price: null,
    duration: null,
  },
  {
    id: 'przedluzanie',
    name: 'Przedłużanie',
    description: 'Długie, idealne paznokcie i nowy kształt.',
    forWhom: [
      'marzysz o długich, idealnych paznokciach',
      'Twoja naturalna płytka jest krucha lub łamliwa',
      'chcesz zmienić kształt paznokci',
      'zależy Ci na mocnej i trwałej stylizacji',
    ],
    durability: 'ok. 3–4 tygodni',
    price: null,
    duration: null,
  },
  {
    id: 'uzupelnienie',
    name: 'Uzupełnienie',
    description: 'Odświeżenie stylizacji bez ściągania całej masy.',
    forWhom: [
      'poprzednia stylizacja jest w dobrej kondycji i wymaga tylko uzupełnienia odrostu',
      'chcesz zmienić stylizację bez ściągania całej masy',
      'chodzisz regularnie na usługę',
      'Twoje paznokcie rosną prosto',
    ],
    durability: null,
    price: null,
    duration: null,
  },
  {
    id: 'korekta',
    name: 'Korekta',
    description: 'Poprawa kształtu i równowagi paznokcia.',
    forWhom: [
      'chcesz odświeżyć stylizację bez jej ściągania',
      'paznokcie zaczynają rosnąć w dół',
      'pojawiły się wykruszenia przy bokach',
      'zależy Ci na poprawie kształtu i równowagi',
      'chcesz przedłużyć trwałość stylizacji',
    ],
    durability: null,
    price: null,
    duration: null,
  },
]

export const pricingNote = {
  title: 'Ceny i terminy',
  text: 'Aktualne ceny i wolne terminy podaję w wiadomości prywatnej. Cena może się zmienić w zależności od długości paznokci, zdobień lub dodatkowych usług. Płatność gotówką, po wykonanej usłudze.',
}

export const menNote = 'Panowie też są mile widziani.'

/**
 * Program poleceń — post z 24.09.2026 („POLECAJ = ZYSKUJ -20%”).
 * TODO: potwierdzić, czy nadal obowiązuje. Ustaw `enabled: false`, aby ukryć.
 */
export const referral = {
  enabled: true,
  title: 'Polecaj = zyskuj −20%',
  steps: [
    'Poleć mnie osobie, która jeszcze u mnie nie była.',
    'Przy rezerwacji niech poda Twoje imię.',
    'Na Waszych wizytach obie macie −20% na stylizację.',
  ],
}
