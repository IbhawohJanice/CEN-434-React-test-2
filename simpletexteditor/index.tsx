import React, { useState } from 'react';
import {
  Button,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

const SimpleTextEditor = () => {
  const [text, setText] = useState('');
  const [savedText, setSavedText] = useState('');

  const handleSave = () => {
    setSavedText(text.trim());
  };

  const handleClear = () => {
    setText('');
    setSavedText('');
  };

  const hasContent = text.trim().length > 0;
  const hasUnsavedChanges = hasContent && text !== savedText;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {hasUnsavedChanges ? '  Draft' : 'Quick Note'}
      </Text>

      <TextInput
        style={[
          styles.input,
          hasUnsavedChanges && styles.inputActive,
        ]}
        multiline
        numberOfLines={5}
        placeholder="Type your thoughts here..."
        placeholderTextColor="#a0aec0"
        value={text}
        onChangeText={setText}
        textAlignVertical="top"
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Save"
          color="#3182ce"
          onPress={handleSave}
          disabled={!hasContent}
        />
        <Button
          title="Clear"
          color="#e53e3e"
          onPress={handleClear}
        />
      </View>

      {savedText ? (
        <View style={styles.savedContainer}>
          <Text style={styles.savedLabel}>Saved note:</Text>
          <Text style={styles.savedContent}>{savedText}</Text>
        </View>
      ) : (
        <Text style={styles.emptyMessage}>Nothing saved yet...</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 24,
    marginHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    marginVertical: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c5282',
    marginBottom: 12,
    textAlign: 'center',
  },

  input: {
    minHeight: 110,
    borderWidth: 1.5,
    borderColor: '#cbd5e0',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#f7fafc',
    marginBottom: 16,
  },
  inputActive: {
    borderColor: '#4299e1',
    backgroundColor: '#ebf8ff',
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
    gap: 12,
  },

  savedContainer: {
    marginTop: 16,
    padding: 14,
    backgroundColor: '#f0fff4',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#9ae6b4',
  },
  savedLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#276749',
    marginBottom: 6,
  },
  savedContent: {
    fontSize: 16,
    color: '#2d3748',
    lineHeight: 22,
  },

  emptyMessage: {
    marginTop: 20,
    textAlign: 'center',
    color: '#a0aec0',
    fontStyle: 'italic',
    fontSize: 15,
  },
});

export default SimpleTextEditor;
