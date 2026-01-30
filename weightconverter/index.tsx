import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const WeightConverter = () => {
  const [kg, setKg] = useState('');

  const pounds =
    kg && !isNaN(Number(kg)) ? (Number(kg) * 2.20462).toFixed(2) : '';

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Weight Converter</Text>

        <Text style={styles.label}>Enter weight (Kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 50"
          keyboardType="numeric"
          value={kg}
          onChangeText={setKg}
        />

        {pounds !== '' && (
          <Text style={styles.resultText}>
            Weight in Pounds: <Text style={styles.bold}>{pounds} lbs</Text>
          </Text>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#FFF8E7', // cream background
  },

  container: {
    margin: 20,
    padding: 24,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 4,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#003A8F',
  },

  label: {
    fontSize: 16,
    marginBottom: 6,
    color: '#333',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  resultText: {
    fontSize: 18,
    textAlign: 'center',
    color: '#222',
  },

  bold: {
    fontWeight: 'bold',
    color: '#C8102E',
  },
});

export default WeightConverter;

