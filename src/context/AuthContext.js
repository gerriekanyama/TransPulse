import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [userInfo, setUserInfo] = useState(null);

  const login = async (email, password) => {
    setIsLoading(true);
    try {
      // Replace with your actual API endpoint
      const response = await axios.post('https://your-api-url.com/api/login', {
        email,
        password,
      });

      let data = response.data;
      setUserInfo(data.user);
      setUserToken(data.token);

      await AsyncStorage.setItem('userInfo', JSON.stringify(data.user));
      await AsyncStorage.setItem('userToken', data.token);
    } catch (e) {
      console.log(`Login error: ${e}`);
    }
    } catch (e) 
      console.log(`Login error: ${e}`);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      setUserToken(null);
      setUserInfo(null);
      await AsyncStorage.removeItem('userInfo');
      await AsyncStorage.removeItem('userToken');
    } catch (e) {
      console.log(`Logout error: ${e}`);
    } finally {
      setIsLoading(false);
    }
  };
    setUserInfo(null);
    await AsyncStorage.removeItem('userInfo');
    await AsyncStorage.removeItem('userToken');
    setIsLoading(false);
  };

  const isLoggedIn = async () => {
    try {
      setIsLoading(true);
      let userInfo = await AsyncStorage.getItem('userInfo');
      let userToken = await AsyncStorage.getItem('userToken');
      userInfo = JSON.parse(userInfo);

      if (userInfo) {
        setUserToken(userToken);
        setUserInfo(userInfo);
      }
      setIsLoading(false);
    } catch (e) {
      console.log(`isLoggedIn error: ${e}`);
    }
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  return (
    <AuthContext.Provider value={{ login, logout, isLoading, userToken, userInfo }}>
      {children}
    </AuthContext.Provider>
  );
};
