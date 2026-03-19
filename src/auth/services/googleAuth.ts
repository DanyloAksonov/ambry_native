import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import {GOOGLE_IOS_CLIENT_ID, GOOGLE_WEB_CLIENT_ID} from '@env';
import {AuthUser} from '@auth/types/auth.types';

export function configureGoogleSignIn(): void {
  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: GOOGLE_IOS_CLIENT_ID,
  });
}

export async function signInWithGoogle(): Promise<AuthUser> {
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();

  const userInfo = response.data?.user;
  if (!userInfo) {
    throw new Error('No user info returned from Google Sign-In');
  }

  return {
    id: userInfo.id,
    email: userInfo.email,
    name: userInfo.name ?? null,
    photo: userInfo.photo ?? null,
  };
}

export async function signOutGoogle(): Promise<void> {
  await GoogleSignin.signOut();
}

export {statusCodes};
