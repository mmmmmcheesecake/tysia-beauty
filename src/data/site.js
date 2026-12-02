/**
 * Podstawowe dane marki i kontaktowe.
 * Pola ustawione na `null` nie są wyświetlane na stronie — wystarczy je uzupełnić,
 * a pojawią się automatycznie (np. telefon, adres, godziny pracy).
 */
export const site = {
  brand: 'Tysia Beauty',
  owner: 'Martyna Stępień',
  role: 'Stylistka paznokci',

  instagram: {
    handle: 'tysiaabeauty',
    profileUrl: 'https://www.instagram.com/tysiaabeauty/',
    // Bezpośredni link do wiadomości prywatnej (DM) — tak umawiane są wizyty.
    dmUrl: 'https://ig.me/m/tysiaabeauty',
  },

  location: {
    locality: 'Kłebanowice',
    commune: 'gmina Radwanice',
    region: 'dolnośląskie',
    // TODO: dokładny adres (ulica, numer, kod pocztowy) — brak na Instagramie.
    street: null,
    postalCode: null,
    // Zapytanie dla Map Google (mapa ładuje się dopiero po kliknięciu).
    mapQuery: 'Kłebanowice, gmina Radwanice',
  },

  // TODO: brak na Instagramie — uzupełnij, jeśli mają być widoczne.
  phone: null, // np. '+48 600 000 000'
  email: null,
  openingHours: null, // np. [{ days: 'Pon–Pt', hours: '9:00–18:00' }]

  booking: 'Wiadomość prywatna na Instagramie',
  payment: 'Gotówka, po wykonanej usłudze',
  cancellation: 'Minimum 24 h przed wizytą',
}

export const navigation = [
  { id: 'o-mnie', label: 'O mnie' },
  { id: 'oferta', label: 'Oferta' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'faq', label: 'FAQ' },
  { id: 'kontakt', label: 'Kontakt' },
]
