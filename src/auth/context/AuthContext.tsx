import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {AuthContextValue, AuthState, AuthUser} from '@auth/types/auth.types';
import {
  configureGoogleSignIn,
  signInWithGoogle,
  signOutGoogle,
} from '@auth/services/googleAuth';

const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<AuthState>(initialState);

  useEffect(() => {
    configureGoogleSignIn();
  }, []);

  const signIn = useCallback(async () => {
    setState(prev => ({...prev, loading: true, error: null}));
    try {
      const user: AuthUser = await signInWithGoogle();
      setState({user, loading: false, error: null});
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Google Sign-In failed';
      setState(prev => ({...prev, loading: false, error: message}));
    }
  }, []);

  const signOut = useCallback(async () => {
    setState(prev => ({...prev, loading: true, error: null}));
    try {
      await signOutGoogle();
      setState({user: null, loading: false, error: null});
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Sign-out failed';
      setState(prev => ({...prev, loading: false, error: message}));
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({...state, signIn, signOut}),
    [state, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
