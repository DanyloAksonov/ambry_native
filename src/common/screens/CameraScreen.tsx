import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export function CameraScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Camera</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: '#666',
  },
});
