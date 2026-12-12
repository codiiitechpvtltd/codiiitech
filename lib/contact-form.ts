export interface ContactValues {
  name: string;
  email: string;
  mobile: string;
  address: string;
  message: string;
}

const googleFormFields: ReadonlyArray<[keyof ContactValues, string]> = [
  ['name', 'entry.1434008827'],
  ['email', 'entry.1327517062'],
  ['mobile', 'entry.497248504'],
  ['address', 'entry.262763108'],
  ['message', 'entry.666453298'],
];

export const contactFormEndpoint =
  'https://docs.google.com/forms/d/e/1FAIpQLScqzlcWaYl8Jnx5o9hrj4NPfXpmunt63VRpNum1Mqyc7_mblg/formResponse';

export function buildContactFormData(values: ContactValues): FormData {
  const data = new FormData();
  for (const [key, field] of googleFormFields) {
    data.append(field, values[key]);
  }
  return data;
}
