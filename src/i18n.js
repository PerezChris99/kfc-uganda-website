import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import en from './locales/en.json';
import lg from './locales/lg.json';
i18n.use(initReactI18next).init({resources:{en:{translation:en},lg:{translation:lg}},lng:'en',fallbackLng:false,interpolation:{escapeValue:false},returnNull:false});
export default i18n;