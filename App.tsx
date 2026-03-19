import React from 'react';
import {Provider} from 'react-redux';
import {store} from '@store';
import {AuthProvider} from '@auth';
import {AppNavigator} from '@navigation/AppNavigator';

function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </Provider>
  );
}

export default App;
