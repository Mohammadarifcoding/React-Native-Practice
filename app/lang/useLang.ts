import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';
import { useState } from 'react';
import { translations } from './data';

const useLang = () => {
  const i18n = new I18n(translations);
  const [lang, setLang] = useState(getLocales()[0].languageCode || 'en');

  i18n.locale = lang;
  i18n.enableFallback = true;

  return [i18n, setLang];
};
export default useLang;
