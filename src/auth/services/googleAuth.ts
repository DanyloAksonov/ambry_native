import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { GOOGLE_IOS_CLIENT_ID, GOOGLE_WEB_CLIENT_ID } from '@env';
import {GoogleAuthUser} from '@user/types/user.types';

export function configureGoogleSignIn(): void {
  console.log({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: GOOGLE_IOS_CLIENT_ID,
  });

  GoogleSignin.configure({
    webClientId: GOOGLE_WEB_CLIENT_ID,
    iosClientId: GOOGLE_IOS_CLIENT_ID,
  });
}

export async function signInWithGoogle(): Promise<{
  user: GoogleAuthUser;
  idToken: string;
}> {
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();

  const userInfo = response.data?.user;
  const idToken = response.data?.idToken;

  if (!userInfo || !idToken) {
    throw new Error('No user info or ID token returned from Google Sign-In');
  }

  return {
    user: {
      id: userInfo.id,
      email: userInfo.email,
      name: userInfo.name ?? null,
      photo: userInfo.photo ?? null,
    },
    idToken,
  };
}

export async function signOutGoogle(): Promise<void> {
  await GoogleSignin.signOut();
}

export { statusCodes };
