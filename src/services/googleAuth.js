import {GoogleSignin} from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

GoogleSignin.configure({
  webClientId:
    '908631530881-aa5mifai51r3g7emc1rd84n4aknt1s85.apps.googleusercontent.com',
  offlineAccess: true,
});

export const googleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    const userInfo =
      await GoogleSignin.signIn();

    console.log(
      'USER INFO => ',
      JSON.stringify(userInfo, null, 2),
    );

    const idToken =
      userInfo.data?.idToken;

    if (!idToken) {
      throw new Error(
        'No ID Token Found',
      );
    }

    const googleCredential =
      auth.GoogleAuthProvider.credential(
        idToken,
      );

    const userCredential =
      await auth().signInWithCredential(
        googleCredential,
      );

    console.log(
      'LOGIN SUCCESS => ',
      userCredential,
    );

    return userCredential;

  } catch (error) {
    console.log(
      'Google Sign In Error => ',
      JSON.stringify(error, null, 2),
    );
  }
};

export const googleLogout = async () => {
  try {
    await GoogleSignin.signOut();
    await auth().signOut();
  } catch (error) {
    console.log(
      'Google Logout Error:',
      error,
    );
  }
};