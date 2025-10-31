import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

export default function CurrencyButton({
  flag,
  name,
}: {
  flag: string;
  name: string;
}) {
  return (
    <View style={styles.buttonContainer}>
      <Text style={styles.flag}>{flag}</Text>
      <Text style={styles.name}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    alignItems: 'center',
  },
  flag: {
    fontSize: 28,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  name: {
    fontSize: 14,
    color: '#2D3436',
    marginBottom: 4,
  },
});
