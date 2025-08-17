import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Colors from '../../constant/Colors';

export default function Welcome() {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <View>
      <View style={styles.imageContainer}>
        <Image
          source={require('./../../assets/images/Momma.jpg')}
          style={styles.image}
        />
        <Text style={{ color: Colors.PRIMARY }}>{t('welcome.subtitle')}</Text>
      </View>

      <View style={styles.contentBox}>
        <Text style={styles.title}>{t('welcome.title')}</Text>
        <Text style={styles.description}>{t('welcome.description')}</Text>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/login/Register')}>
          <Text style={styles.buttonText}>{t('welcome.continue')}</Text>
        </TouchableOpacity>

        <Text style={styles.note}>{t('welcome.note')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    display: 'flex',
    alignItems: 'center',
    marginTop: 40,
  },
  image: {
    width: 370,
    marginHorizontal: 20,
    height: 320,
    borderRadius: 23,
  },
  contentBox: {
    padding: 24,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 10,
    height: '100%',
  },
  title: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 30,
  },
  description: {
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
  },
  button: {
    backgroundColor: 'white',
    borderRadius: 99,
    marginTop: 27,
  },
  buttonText: {
    textAlign: 'center',
    fontSize: 30,
    color: Colors.PRIMARY,
  },
  note: {
    textAlign: 'center',
    color: 'white',
    marginTop: 4,
  },
});
