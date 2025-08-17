import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import moment from 'moment';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../constant/Colors';

export default function Profile() {
  const router = useRouter();
  const { t } = useTranslation();
  const [user, setUser] = useState(null);
  const [dueDate, setDueDate] = useState(null);
  const [pregnancyDate, setPregnancyDate] = useState(null);

  useFocusEffect(
    useCallback(() => {
      loadUserInfo();
      loadDates();
    }, [])
  );

  const loadUserInfo = async () => {
    const storedUser = await AsyncStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  };

  const loadDates = async () => {
    const storedReminders = await AsyncStorage.getItem('reminders');
    if (storedReminders) {
      const reminders = JSON.parse(storedReminders);
      const due = reminders.find(
        r => r.label === t('reminder.estimatedDueDate')
      );
      if (due) setDueDate(moment(due.date).format('YYYY-MM-DD'));
    }

    const storedPregnancyDate = await AsyncStorage.getItem('pregnancyDate');
    if (storedPregnancyDate) {
      setPregnancyDate(moment(storedPregnancyDate).format('YYYY-MM-DD'));
    }
  };

  const handleLogout = async () => {
    router.replace('/login/SignIn');
  };

  const handleDeleteAccount = async () => {
    await AsyncStorage.clear();
    router.replace('/login/Language');
  };

  const callEmergency = (number) => {
    Linking.openURL(`tel:${number}`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileSection}>
        <Image
          source={require('./../../assets/images/Momma.jpg')}
          style={styles.avatar}
        />
        <Text style={styles.username}>
          {user?.fullName || t('profile.defaultUser')}
        </Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoLabel}>{t('profile.pregnancyStartDate')}</Text>
        <Text style={styles.infoValue}>{pregnancyDate || t('profile.notSet')}</Text>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoLabel}>{t('profile.estimatedDueDate')}</Text>
        <Text style={styles.infoValue}>{dueDate || t('profile.notSet')}</Text>
      </View>

      <View style={styles.emergencySection}>
        <Text style={styles.sectionTitle}>{t('profile.emergencyHelplines')}</Text>
        <TouchableOpacity
          style={styles.emergencyBtn}
          onPress={() => callEmergency('911')}
        >
          <Text style={styles.btnText}>🚨 {t('profile.callPolice')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.emergencyBtn}
          onPress={() => callEmergency('112')}
        >
          <Text style={styles.btnText}>🚑 {t('profile.callAmbulance')}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleLogout}>
          <Text style={styles.btnText}>{t('profile.logout')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { backgroundColor: '#b00020' }]}
          onPress={handleDeleteAccount}
        >
          <Text style={styles.btnText}>{t('profile.deleteAccount')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 20,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 12,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.PRIMARY,
  },
  infoSection: {
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#eef',
    borderRadius: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 4,
  },
  emergencySection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.PRIMARY,
    marginBottom: 10,
  },
  emergencyBtn: {
    backgroundColor: Colors.PRIMARY,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  actions: {
    marginTop: 'auto',
  },
  actionBtn: {
    backgroundColor: Colors.PRIMARY,
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
