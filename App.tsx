import React from 'react';
import {ApolloProvider} from '@apollo/client/react';
import {Provider} from 'react-redux';
import {store} from '@common/store';
import {apolloClient} from '@common/api/apolloClient';
import {AuthProvider} from '@auth';
import {AppNavigator} from '@navigation/AppNavigator';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <Provider store={store}>
        <AuthProvider>
          <AppNavigator />
        </AuthProvider>
      </Provider>
    </ApolloProvider>
  );
}

export default App;
