import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import en from '../i18n/en/translation.json'
import fr from '../i18n/fr/translation.json'
const browserLanguage = navigator.language

i18n
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: false,
    lng: browserLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    }, 
    resources: {
      en: {
        translation: en
      },
      fr: {
        translation: fr
      }
    }
  });

export default i18n