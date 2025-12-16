import { View, Text } from 'react-native'
import React from 'react'
import Login from './screens/Login';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

const Stack =  createNativeStackNavigator();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false}}>
        <Stack.Screen name = "Login" component ={Login} />
      </Stack.Navigator>
    </NavigationContainer>

  )
}

export default App