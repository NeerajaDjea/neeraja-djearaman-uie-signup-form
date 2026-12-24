export interface SignupField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel';
  required: boolean;
  autocomplete?: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
}

export interface SignupResponse {
  message: string;
}

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';
