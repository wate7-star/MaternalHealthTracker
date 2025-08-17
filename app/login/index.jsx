import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Colors from '../../constant/Colors';


export default function index() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      const user = await AsyncStorage.getItem('user');

      if (user) {
        // Already registered → Go to PIN login
        router.replace('/login/SignIn');
      } else {
        // First time user → Go to welcome screen
        router.replace('/login/Language');
      }
    };

    checkUser();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
      }}
    >
      <ActivityIndicator size="large" color={Colors.PRIMARY} />
    </View>
  );
}
