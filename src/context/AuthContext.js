import React, {
  createContext,
  useEffect,
  useState,
} from 'react';

import auth from '@react-native-firebase/auth';

export const AuthContext =
  createContext();

export const AuthProvider = ({
  children,
}) => {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const unsubscribe =
      auth().onAuthStateChanged(
        currentUser => {
          setUser(currentUser);
          setLoading(false);
        },
      );

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
      }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};