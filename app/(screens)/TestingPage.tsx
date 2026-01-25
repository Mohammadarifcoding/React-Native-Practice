import React from 'react';
import { Button, Text, View } from 'react-native';
import useLang from '../lang/useLang';

const TestingPage = () => {
  const [lang, setLang] = useLang();
  return (
    <View>
      <Button
        title={`change language ${lang.locale === 'en' ? 'bn' : 'en'}`}
        onPress={() => setLang(lang.locale === 'en' ? 'bn' : 'en')}
      ></Button>
      <Text> textInComponentfsdffdsf {lang.t('welcome')}</Text>
    </View>
  );
};
export default TestingPage;
