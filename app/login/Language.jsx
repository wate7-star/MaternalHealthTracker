import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';
import { changeLanguage } from './../../i18n'; // ✅ Use the correct function

export default function LanguageSelector() {
  const router = useRouter();

  const chooseLanguage = (lang) => {
    changeLanguage(lang); // ✅ Fix here
    router.replace('/login/Welcome');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 30, textAlign: 'center' }}>
        Select Language / Chagua Lugha
      </Text>
      <Button title="English" onPress={() => chooseLanguage('en')} />
      <View style={{ height: 20 }} />
      <Button title="Kiswahili" onPress={() => chooseLanguage('sw')} />
        <View style={{ height: 20 }} />
        <Button title="Islamic" onPress={() => chooseLanguage('is')} />
        <View style={{ height: 20 }} />
        <Button title="Agikuyu" onPress={() => chooseLanguage('ki')} />
          <View style={{ height: 20 }} />
        <Button title="Luo" onPress={() => chooseLanguage('lu')} />
          <View style={{ height: 20 }} />
        <Button title="kalenjin" onPress={() => chooseLanguage('ka')} />
    </View>
    
  );
}
