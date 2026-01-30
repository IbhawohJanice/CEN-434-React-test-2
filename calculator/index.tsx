import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const StylishCalculator = () => {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState<number | string>('N/A');

  const calculate = (op: string) => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    if (isNaN(a) || isNaN(b)) {
      setResult('Invalid input');
      return;
    }

    let res: number | string;
    switch (op) {
      case '+': res = a + b; break;
      case '-': res = a - b; break;
      case 'x': res = a * b; break;
      case '/': res = b !== 0 ? a / b : 'Cannot divide by 0'; break;
      default: res = 'Error';
    }
    setResult(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> CASIO Calculator991ES 🌟</Text>
      
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter first number"
        value={num1}
        onChangeText={setNum1}
      />
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter second number"
        value={num2}
        onChangeText={setNum2}
      />

      <View style={styles.buttonRow}>
        {['+', '-', '*', '/'].map((op) => (
          <TouchableOpacity
            key={op}
            style={styles.calcButton}
            onPress={() => calculate(op)}
          >
            <Text style={styles.buttonText}>{op}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.result}>Result: {result}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#4a148c',
  },
  input: {
    height: 50,
    borderWidth: 2,
    borderColor: '#7b1fa2',
    borderRadius: 11,
    paddingHorizontal: 15,
    fontSize: 18,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 20,
  },
  calcButton: {
    flex: 1,
    marginHorizontal: 5,
    backgroundColor: '#ab47bc',
    paddingVertical: 15,
    borderRadius: 100,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#e1bee7',
    color: 'blue',


  },
});

export default StylishCalculator;