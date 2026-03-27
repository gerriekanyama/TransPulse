import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthContext } from '../context/AuthContext';

import LoginScreen from '../screens/LoginScreen';
import CustomerDashboard from '../screens/CustomerDashboard';
import AgentPortal from '../screens/AgentPortal';
import KycScreen from '../screens/KycScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { userToken, userInfo, isLoading } = useContext(AuthContext);

  if (isLoading) {
    // You could return a Splash Screen here
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {userToken == null ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            {userInfo?.role === 'agent' ? (
              <Stack.Screen 
                name="AgentPortal" 
                component={AgentPortal} 
                options={{ title: 'Agent Terminal' }}
              />
            ) : (
              <Stack.Screen 
                name="CustomerDashboard" 
                component={CustomerDashboard} 
                options={{ title: 'TransPulse Home' }}
              />
            )}
            <Stack.Screen 
              name="KYC" 
              component={KycScreen} 
              options={{ title: 'Identity Verification' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
