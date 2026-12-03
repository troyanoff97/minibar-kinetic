export interface BusinessContacts {
  phone: string | null;
  whatsapp: string | null;
  telegram: string | null;
  email: string | null;
}

/** No confirmed MINI BAR order channel was supplied. Do not substitute developer contacts. */
export const businessContacts: BusinessContacts = {
  phone: null,
  whatsapp: null,
  telegram: null,
  email: null,
};

/** A separately labelled developer credit, never the bar's booking channel. */
export const developerCredit = {
  name: 'Даниил Троянов',
  phone: '+77055837474',
  label: 'Разработка сайта',
  email: 'daniil.troyanovvv@gmail.com',
  whatsapp: 'https://wa.me/77055837474',
} as const;
