import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';

import {googleLogin} from '../services/googleAuth';
import {facebookLogin} from '../services/facebookAuth';

const LoginScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>
          Welcome Back
        </Text>

        <Text style={styles.subtitle}>
          Continue with your account
        </Text>

        {/* Google Button */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={googleLogin}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/300/300221.png'
            }}
            style={styles.icon}
          />

          <Text style={styles.buttonText}>
            Continue with Google
          </Text>
        </TouchableOpacity>

        {/* Facebook Button */}
        <TouchableOpacity
          style={styles.socialButton}
          onPress={facebookLogin}
          >
          <Image
            source={{
              uri: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png',
            }}
            style={styles.icon}
          />

          <Text style={styles.buttonText}>
            Continue with Facebook
          </Text>
        </TouchableOpacity>

        {/* Apple Button */}
        <TouchableOpacity
          style={styles.socialButton}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/0/747.png',
            }}
            style={styles.icon}
          />

          <Text style={styles.buttonText}>
            Continue with Apple
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  card: {
    width: '100%',
    backgroundColor: '#F8F8F8',
    padding: 25,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 5,
  },

  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },

  logoText: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: '700',
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },

  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },

  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 14,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
});