import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {AuthContextValue, AuthState} from '@auth/types/auth.types';
import {
  configureGoogleSignIn,
  signInWithGoogle,
  signOutGoogle,
} from '@auth/services/googleAuth';
import {GOOGLE_AUTH_MUTATION} from '@auth/graphql/mutations';
import {ME_QUERY} from '@auth/graphql/queries';
import {apolloClient} from '@common/api/apolloClient';
import {tokenStorage} from '@common/api/tokenStorage';

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [state, setState] = useState<AuthState>(initialState);

  useEffect(() => {
    configureGoogleSignIn();

    async function restoreSession() {
      try {
        const token = await tokenStorage.get();
        if (!token) {
          setState({user: null, loading: false, error: null});
          return;
        }
        const {data} = await apolloClient.query({query: ME_QUERY});
        setState({user: data!.me, loading: false, error: null});
      } catch {
        await tokenStorage.remove();
        setState({user: null, loading: false, error: null});
      }
    }

    restoreSession();
  }, []);

  const signIn = useCallback(async () => {
    setState(prev => ({...prev, loading: true, error: null}));
    try {
      const idToken = await signInWithGoogle();

      const {data} = await apolloClient.mutate({
        mutation: GOOGLE_AUTH_MUTATION,
        variables: {input: {idToken}},
      });

      if (!data) {
        throw new Error('No data returned from googleAuth mutation');
      }

      const {accessToken, user} = data.googleAuth;
      await tokenStorage.set(accessToken);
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
      await tokenStorage.remove();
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
