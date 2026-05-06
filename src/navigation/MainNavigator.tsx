import React from 'react';
import {Text} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {HomeScreen} from '@common/screens/HomeScreen';
import {CameraScreen} from '@common/screens/CameraScreen';
import {ProfileScreen} from '@common/screens/ProfileScreen';

export type MainTabParamList = {
  Home: undefined;
  Camera: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const icons: Record<keyof MainTabParamList, string> = {
  Home: '⌂',
  Camera: '⊙',
  Profile: '◯',
};

export function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({color, size}) => (
          <Text style={{fontSize: size, color}}>{icons[route.name]}</Text>
        ),
        tabBarActiveTintColor: '#4285F4',
        tabBarInactiveTintColor: '#999',
        headerShown: true,
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Camera" component={CameraScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
