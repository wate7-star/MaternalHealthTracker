import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Notifications from 'expo-notifications';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../constant/Colors';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function Reminder() {
  const [pregnancyDate, setPregnancyDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [reminders, setReminders] = useState([]);
  const { t } = useTranslation();

  useEffect(() => {
    loadReminders();
  }, []);

  const loadReminders = async () => {
    const stored = await AsyncStorage.getItem('reminders');
    if (stored) setReminders(JSON.parse(stored));
  };

  const scheduleNotification = async (title, date) => {
    const trigger = new Date(date);
    if (trigger > new Date()) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body: `${t('reminder.notificationPrefix')} ${title}`,
        },
        trigger,
      });
    }
  };

  const handleGenerateReminders = async () => {
    const conceptionDate = moment(pregnancyDate);
    if (!conceptionDate.isValid()) {
      Alert.alert(t('reminder.invalidDateTitle'), t('reminder.invalidDateMessage'));
      return;
    }

    const dueDate = moment(conceptionDate).add(40, 'weeks');

    const checkupDates = [
      { label: t('reminder.firstCheckup'), date: moment(conceptionDate).add(4, 'weeks') },
      { label: t('reminder.secondCheckup'), date: moment(conceptionDate).add(12, 'weeks') },
      { label: t('reminder.thirdCheckup'), date: moment(conceptionDate).add(20, 'weeks') },
      { label: t('reminder.fourthCheckup'), date: moment(conceptionDate).add(28, 'weeks') },
      { label: t('reminder.fifthCheckup'), date: moment(conceptionDate).add(36, 'weeks') },
    ];

    const postnatalReminders = [
      { label: t('reminder.baby6Weeks'), date: moment(dueDate).add(6, 'weeks') },
      { label: t('reminder.baby10Weeks'), date: moment(dueDate).add(10, 'weeks') },
      { label: t('reminder.baby14Weeks'), date: moment(dueDate).add(14, 'weeks') },
    ];

    const allReminders = [
      { label: t('reminder.estimatedDueDate'), date: dueDate },
      ...checkupDates,
      ...postnatalReminders,
    ];

    setReminders(allReminders);
    await AsyncStorage.setItem('reminders', JSON.stringify(allReminders));
    await AsyncStorage.setItem('pregnancyDate', pregnancyDate.toISOString());

    allReminders.forEach(item => {
      scheduleNotification(item.label, item.date.toDate());
    });

    Alert.alert(t('reminder.successTitle'), t('reminder.successMessage'));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{t('reminder.title')}</Text>

      <Text style={styles.label}>{t('reminder.dateLabel')}</Text>
      <TouchableOpacity style={styles.input} onPress={() => setShowPicker(true)}>
        <Text style={{ color: '#000' }}>{moment(pregnancyDate).format('YYYY-MM-DD')}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={pregnancyDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) setPregnancyDate(selectedDate);
          }}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={handleGenerateReminders}>
        <Text style={styles.buttonText}>{t('reminder.button')}</Text>
      </TouchableOpacity>

      {reminders.length > 0 && (
        <View style={styles.remindersContainer}>
          <Text style={styles.subHeader}>{t('reminder.yourReminders')}</Text>
          {reminders.map((item, index) => (
            <View key={index} style={styles.reminderCard}>
              <Text style={styles.reminderText}>{item.label}</Text>
              <Text style={styles.dateText}>{moment(item.date).format('YYYY-MM-DD')}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: 'white', flex: 1, marginTop: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: Colors.PRIMARY },
  label: { fontSize: 16, marginBottom: 8, color: '#333' },
  input: {
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    color: '#000',
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold' },
  remindersContainer: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 15,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.PRIMARY,
    marginBottom: 10,
  },
  reminderCard: {
    backgroundColor: Colors.PRIMARY,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  reminderText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  dateText: { color: 'white', fontSize: 14, marginTop: 4 },
});
