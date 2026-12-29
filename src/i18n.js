import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import en from './locales/en.json';
import lg from './locales/lg.json';

function initialLocale(){
 if(typeof window!=='undefined'&&(window.location.pathname==='/lg'||window.location.pathname.startsWith('/lg/')))return 'lg';
 try{return window.localStorage.getItem('kfc-locale')==='lg'?'lg':'en';}catch{return 'en';}
}

i18n.use(initReactI18next).init({
 resources:{en:{translation:en},lg:{translation:lg}},
 lng:initialLocale(),
 fallbackLng:'en',
 interpolation:{escapeValue:false},
 returnNull:false
});
export default i18n;
