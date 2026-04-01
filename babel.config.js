module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
        alias: {
          '@src': './src',
          '@auth': './src/auth',
          '@common': './src/common',
          '@navigation': './src/navigation',
          '@screens': './src/screens',
          '@user': './src/user',
          '@gql': './src/gql',
        },
      },
    ],
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: '.env',
        safe: true,
      },
    ],
  ],
};
