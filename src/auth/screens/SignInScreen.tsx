import React from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {GoogleSigninButton} from '@react-native-google-signin/google-signin';
import {useTranslation} from 'react-i18next';
import {useAuth} from '@auth/hooks/useAuth';

export function SignInScreen() {
  const {signIn, loading, error} = useAuth();
  const {t} = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('Welcome to Ambry')}</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <GoogleSigninButton
          color="dark"
          onPress={signIn}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  error: {
    color: 'red',
    textAlign: 'center',
  },
});
