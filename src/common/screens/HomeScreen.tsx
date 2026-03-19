import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {useAuth} from '@auth/hooks/useAuth';

export function HomeScreen() {
  const { user, signOut, loading } = useAuth();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>You're signed in!</Text>
      {user?.name ? <Text style={styles.name}>{user.name}</Text> : null}
      {user?.email ? <Text style={styles.email}>{user.email}</Text> : null}

      <TouchableOpacity
        style={styles.button}
        onPress={signOut}
        disabled={loading}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
  },
  email: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    marginTop: 32,
    backgroundColor: '#DB4437',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
