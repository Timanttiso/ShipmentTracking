import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import fi from './translations/fi.json';
import sv from './translations/sv.json';
import en from './translations/en.json';

void i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            fi: { translation: fi },
            sv: { translation: sv },
            en: { translation: en }
        },
        fallbackLng: 'fi',
        supportedLngs: ['fi', 'sv', 'en'],
        interpolation: { escapeValue: false }
    });

i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng;
});
console.log('stored:', localStorage.getItem('i18nextLng'), 'detected:', i18n.language, 'resolved:', i18n.resolvedLanguage);
export default i18n;