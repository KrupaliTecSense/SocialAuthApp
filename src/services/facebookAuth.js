import {
    LoginManager,
    AuthenticationToken,
} from 'react-native-fbsdk-next';

import auth from '@react-native-firebase/auth';

import { sha256 } from 'react-native-sha256';

// Generate random nonce manually
const generateNonce = length => {
    const chars =
        'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    let result = '';

    for (let i = 0; i < length; i++) {
        result += chars.charAt(
            Math.floor(Math.random() * chars.length),
        );
    }

    return result;
};

export const facebookLogin = async () => {
    try {
        // Raw nonce
        const rawNonce = generateNonce(32);

        // Hashed nonce
        const hashedNonce =
            await sha256(rawNonce);

        // Facebook login
        const result =
            await LoginManager.logInWithPermissions(
                ['public_profile', 'email'],
                'limited',
                hashedNonce,
            );

        if (result.isCancelled) {
            throw new Error(
                'User cancelled login',
            );
        }

        // Get token
        const data =
            await AuthenticationToken.getAuthenticationTokenIOS();

        if (
            !data?.authenticationToken
        ) {
            throw new Error(
                'No authentication token',
            );
        }

        // Firebase credential
        const facebookCredential =
            auth.FacebookAuthProvider.credential(
                data.authenticationToken,
                rawNonce,
            );

        // Firebase sign in
        const userCredential =
            await auth().signInWithCredential(
                facebookCredential,
            );

        console.log(
            'Facebook Login Success ✅',
        );

        return userCredential;
    } catch (error) {
        console.log(
            'Facebook Login Error:',
            error,
        );

        throw error;
    }
};

export const facebookLogout =
    async () => {
        try {
            await LoginManager.logOut();
            await auth().signOut();
        } catch (error) {
            console.log(error);
        }
    };