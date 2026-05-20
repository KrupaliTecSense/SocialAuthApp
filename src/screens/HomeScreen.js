import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';

import auth from '@react-native-firebase/auth';

import { googleLogout } from '../services/googleAuth';

const HomeScreen = () => {
  const user = auth().currentUser;

  const provider =
    user?.providerData?.[0]?.providerId;

  const loginProvider =
    provider === 'google.com'
      ? 'Google'
      : provider === 'facebook.com'
        ? 'Facebook'
        : provider === 'apple.com'
          ? 'Apple'
          : 'Unknown';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        {/* Profile Image */}
        <Image
          source={{
            uri:
              user?.photoURL ||
              'https://cdn-icons-png.flaticon.com/512/149/149071.png',
          }}
          style={styles.profileImage}
        />

        {/* Welcome Text */}
        <Text style={styles.welcomeText}>
          Welcome 👋
        </Text>

        {/* User Name */}
        <Text style={styles.name}>
          {user?.displayName || 'User'}
        </Text>

        {/* User Email */}
        <Text style={styles.email}>
          {user?.email}
        </Text>

        <Text style={styles.providerText}>
          Signed in with {loginProvider}
        </Text>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={googleLogout}
          style={styles.logoutButton}>
          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    // paddingHorizontal: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#F8F8F8',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 5,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },

  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
    marginBottom: 10,
  },

  name: {
    fontSize: 22,
    fontWeight: '600',
    color: '#222',
    marginBottom: 6,
  },

  email: {
    fontSize: 15,
    color: '#666',
    marginBottom: 30,
  },

  logoutButton: {
    width: '100%',
    backgroundColor: '#111',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },

  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  providerText: {
    fontSize: 15,
    color: '#1877F2',
    fontWeight: '600',
    marginBottom: 30,
  },
});