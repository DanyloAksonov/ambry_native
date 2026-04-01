module.exports = {
  locales: ['en'],
  output: 'src/i18n/locales/$LOCALE.json',
  input: ['src/**/*.{ts,tsx}'],
  defaultValue: (locale, _namespace, key) => {
    if (locale === 'en') return key;
    return '';
  },
  keepRemoved: false,
  sort: true,
};
