import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [pin, setPin] = useState('');
  const router = useRouter();
  const { t } = useTranslation();

  const handleRegister = async () => {
    if (!fullName || pin.length !== 4) {
      Alert.alert(t('register.error'));
      return;
    }

    try {
      const userData = { fullName, pin };
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      Alert.alert(t('register.success'));
      router.replace('/(tabs)/Home');
    } catch (error) {
      console.error('Error saving data:', error);
      Alert.alert(t('register.generalError'));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{t('register.title')}</Text>

      <Text style={styles.label}>{t('register.fullName')}</Text>
      <TextInput
        style={styles.input}
        placeholder={t('register.placeholderName')}
        value={fullName}
        onChangeText={setFullName}
      />

      <Text style={styles.label}>{t('register.pin')}</Text>
      <TextInput
        style={styles.input}
        placeholder={t('register.placeholderPin')}
        secureTextEntry
        keyboardType="numeric"
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>{t('register.button')}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 32,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1f7a1f',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
