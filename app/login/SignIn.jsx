import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Colors from '../../constant/Colors';

export default function SignIn() {
  const [pin, setPin] = useState('');
  const [storedPin, setStoredPin] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const getUserData = async () => {
      const user = await AsyncStorage.getItem('user');
      if (user) {
        const parsed = JSON.parse(user);
        setStoredPin(parsed.pin);
      } else {
        Alert.alert('No User', 'No account found. Please register first.');
        router.replace('/login/Register');
      }
    };
    getUserData();
  }, []);

  const handleLogin = async () => {
    if (pin === storedPin) {
      await AsyncStorage.setItem('isLoggedIn', 'true'); // Optional: track login session
      router.replace('(tabs)/Home');
    } else {
      Alert.alert('Incorrect PIN', 'Please try again.');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.heading}>Enter PIN</Text>

      <TextInput
        style={styles.input}
        placeholder="****"
        placeholderTextColor="#aaa"
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        secureTextEntry
        maxLength={4}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace('/login/Register')}
        style={{ marginTop: 20 }}
      >
        <Text style={{ textAlign: 'center', color: Colors.PRIMARY }}>
          Not Registered? Register Now
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 24,
    justifyContent: 'center',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Colors.PRIMARY,
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
    letterSpacing: 10,
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 16,
    borderRadius: 99,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
