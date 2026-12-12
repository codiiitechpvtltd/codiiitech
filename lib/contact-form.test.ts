import { describe, expect, it } from 'vitest';
import { buildContactFormData, ContactValues } from './contact-form';

describe('contact form submission payload', () => {
  it('maps every form field to the existing Google Form entry', () => {
    const values: ContactValues = {
      name: 'Jordan Lee',
      email: 'jordan@example.com',
      mobile: '+91 70000 00000',
      address: 'example.com',
      message: 'Tell me about your services.',
    };

    const payload = buildContactFormData(values);

    expect(payload.get('entry.1434008827')).toBe(values.name);
    expect(payload.get('entry.1327517062')).toBe(values.email);
    expect(payload.get('entry.497248504')).toBe(values.mobile);
    expect(payload.get('entry.262763108')).toBe(values.address);
    expect(payload.get('entry.666453298')).toBe(values.message);
  });
});
