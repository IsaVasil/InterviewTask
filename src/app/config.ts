import { Client } from './models';

type ClientFieldKey = keyof Client;

export interface ClientFieldConfig {
  key: ClientFieldKey;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'number';
  readonly: boolean;
  required?: boolean;
  minLength?: number;
  options?: string[];
}

export const CLIENT_FORM_CONFIG: ClientFieldConfig[] = [
  { key: 'name', label: 'First Name', type: 'text', readonly: false, required: true },
  { key: 'secondName', label: 'Last Name', type: 'text', readonly: false, required: true },
  { key: 'email', label: 'Email', type: 'email', readonly: false, required: true },
  { key: 'phone', label: 'Phone Number', type: 'tel', readonly: false, required: true, minLength: 10 },
  { key: 'address', label: 'Address', type: 'text', readonly: false, required: true },
  { key: 'city', label: 'City', type: 'text', readonly: false, required: true },
  { key: 'country', label: 'Country', type: 'text', readonly: false, required: true },
  { key: 'accountNumber', label: 'Account Number', type: 'text', readonly: true },
  { key: 'bankCard', label: 'Bank Card', type: 'text', readonly: true }
];

export const CLIENT_FORM_FIELDS = Object.fromEntries(
  CLIENT_FORM_CONFIG.map((field) => [field.key, field])
) as Record<ClientFieldKey, ClientFieldConfig>;
