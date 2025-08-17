// i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './app/locales/en';
import ka from './app/locales/ka';
import ki from './app/locales/ki';
import lu from './app/locales/lu';
import sw from './app/locales/sw';
import is from './app/locales/is';

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  lng: 'en', // default language
  fallbackLng: 'en',
  resources: {
    en: { translation: en },
    sw: { translation: sw },
    ki: { translation: ki },
    lu: { translation: lu },
    ka: { translation: ka },
    is: { translation: is },
  },
  interpolation: {
    escapeValue: false,
  },
});

// Export a function to change language
export const changeLanguage = (lng) => {
  i18n.changeLanguage(lng);
};

export default i18n;
