import {AuthenticatedUser} from '@user/types/user.types';

export interface AuthState {
  user: AuthenticatedUser | null;
  loading: boolean;
  error: string | null;
}

export interface AuthContextValue extends AuthState {
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}
