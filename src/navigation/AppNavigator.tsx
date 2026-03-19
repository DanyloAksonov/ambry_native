import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {useAuth} from '@auth';
import {AuthNavigator} from '@navigation/AuthNavigator';
import {MainNavigator} from '@navigation/MainNavigator';

export function AppNavigator() {
  const {user} = useAuth();

  return (
    <NavigationContainer>
      {user ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
