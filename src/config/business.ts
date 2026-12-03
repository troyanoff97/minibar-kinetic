export interface BusinessContacts {
  phone: string | null;
  whatsapp: string | null;
  telegram: string | null;
  email: string | null;
}

/** Temporary inquiry number approved for this concept. Replace it with the bar’s number at handoff. */
export const businessContacts: BusinessContacts = {
  phone: null,
  whatsapp: '+77055837474',
  telegram: null,
  email: null,
};

/** Developer credit is maintained independently of the inquiry number. */
export const developerCredit = {
  name: 'Даниил Троянов',
  phone: '+77055837474',
  label: 'Разработка сайта',
  email: 'daniil.troyanovvv@gmail.com',
  whatsapp: 'https://wa.me/77055837474',
} as const;
