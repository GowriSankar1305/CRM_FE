export type Gender = 'male' | 'female' | 'other';

export interface RegisterRequest {
  readonly fullName: string;
  readonly username: string;
  readonly password: string;
  readonly mobile: string;
  readonly email: string;
  readonly gender: Gender;
  readonly dob: string;
}

export interface RegisterResponse {
  readonly message?: string;
}
