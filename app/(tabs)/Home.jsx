import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Colors from '../../constant/Colors';

export default function Index() {
  const [search, setSearch] = useState('');
  const [filteredAdvice, setFilteredAdvice] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [userName, setUserName] = useState('');
  const [greeting, setGreeting] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { t, i18n } = useTranslation();

  const categories = [
    'all',
    'nutrition',
    'checkups',
    'emergency',
    'lifestyle',
    'sexualHealth',
    'mentalHealth',
    'labor',
    'medication',
    'general',
  ];

  // Set greeting message based on time
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    let timeKey = 'home.greeting.morning';
    if (hour >= 12 && hour < 17) timeKey = 'home.greeting.afternoon';
    else if (hour >= 17 && hour < 21) timeKey = 'home.greeting.evening';
    else if (hour >= 21 || hour < 5) timeKey = 'home.greeting.night';

    setGreeting(t(timeKey));
  }, [i18n.language]);

  // Load user from AsyncStorage
  useEffect(() => {
    const getUser = async () => {
      const stored = await AsyncStorage.getItem('user');
      const user = stored ? JSON.parse(stored) : null;
      if (user) setUserName(user.fullName || user.name || '');
    };

    getUser();
  }, []);

  // Load and filter translated advice from translation files
  useEffect(() => {
    const loadTranslatedAdvice = () => {
      const adviceList = Array.from({ length: 25 }, (_, i) => {
        const id = (i + 1).toString();
        return {
          id,
          question: t(`home.advice.${id}.question`),
          answer: t(`home.advice.${id}.answer`),
          category: t(`home.advice.${id}.category`, { defaultValue: 'general' }),
        };
      });

      const results = adviceList.filter(
        (item) =>
          item.question.toLowerCase().includes(search.toLowerCase()) &&
          (selectedCategory === 'all' || item.category === selectedCategory)
      );

      setFilteredAdvice(results);
    };

    loadTranslatedAdvice();
  }, [search, selectedCategory, i18n.language]);

  const handleSearch = (text) => {
    setSearch(text);
  };

  const handleCategorySelect = (categoryKey) => {
    setSelectedCategory(categoryKey);
  };

  const toggleAnswer = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>
        {greeting}, {userName ? userName.split(' ')[0] : t('general.user')}
      </Text>

      <TextInput
        value={search}
        onChangeText={handleSearch}
        placeholder={t('home.searchPlaceholder')}
        style={styles.input}
      />

      <View style={styles.categories}>
        {categories.map((catKey) => (
          <TouchableOpacity
            key={catKey}
            onPress={() => handleCategorySelect(catKey)}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === catKey ? Colors.PRIMARY : '#e0e0e0',
              },
            ]}
          >
            <Text
              style={{
                color: selectedCategory === catKey ? 'white' : 'black',
              }}
            >
              {t(`home.categories.${catKey}`)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filteredAdvice.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>
          {t('home.noResults')}
        </Text>
      ) : (
        <FlatList
          data={filteredAdvice}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => toggleAnswer(item.id)}
              style={styles.card}
            >
              <Text style={styles.question}>{item.question}</Text>
              {selectedId === item.id && (
                <Text style={styles.answer}>{item.answer}</Text>
              )}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: 'white', flex: 1, marginTop: 20 },
  greeting: {
    fontSize: 18,
    color: Colors.PRIMARY,
    marginBottom: 10,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  input: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  categoryButton: {
    padding: 8,
    margin: 4,
    borderRadius: 15,
  },
  card: {
    backgroundColor: Colors.PRIMARY,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  question: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  answer: {
    color: 'white',
    marginTop: 5,
    fontSize: 14,
  },
});
