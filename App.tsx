import React from 'react';
import {ApolloProvider} from '@apollo/client/react';
import {apolloClient} from '@common/api/apolloClient';
import {AuthProvider} from '@auth';
import {AppNavigator} from '@navigation/AppNavigator';

function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </ApolloProvider>
  );
}

export default App;
