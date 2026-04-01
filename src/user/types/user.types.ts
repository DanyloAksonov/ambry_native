export interface GoogleAuthUser {
  id: string;
  email: string;
  name: string | null;
  photo: string | null;
}

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string | null;
  photo: string | null;
}
