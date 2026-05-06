import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useAuth} from '@auth/hooks/useAuth';

export function ProfileScreen() {
  const {user, signOut, loading} = useAuth();

  return (
    <View style={styles.container}>
      {user?.photo ? (
        <Image source={{uri: user.photo}} style={styles.avatar} />
      ) : (
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarInitial}>
            {user?.name?.charAt(0).toUpperCase() ?? '?'}
          </Text>
        </View>
      )}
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
    alignItems: 'center',
    paddingTop: 48,
    padding: 24,
    gap: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
  },
  name: {
    fontSize: 20,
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
