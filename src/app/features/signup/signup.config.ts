import { SignupField } from './signup.model';

export const SIGNUP_FIELDS: readonly SignupField[] = [
  {
    name: 'firstName',
    label: 'First name',
    type: 'text',
    required: true,
    autocomplete: 'given-name',
  },
  {
    name: 'lastName',
    label: 'Last name',
    type: 'text',
    required: true,
    autocomplete: 'family-name',
  },
  {
    name: 'email',
    label: 'Email address',
    type: 'email',
    required: true,
    autocomplete: 'email',
  },
];
