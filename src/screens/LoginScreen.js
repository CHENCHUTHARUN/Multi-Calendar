import * as AuthSession from 'expo-auth-session';
import { Button, Text, View } from 'react-native';

export default function LoginScreen({ onLogin }) {

  const handleLogin = async () => {
    // Expo redirect URL
    const redirectUri = AuthSession.makeRedirectUri({
      useProxy: true,
    });

    // Google OAuth URL
    const authUrl =
      'https://accounts.google.com/o/oauth2/v2/auth' +
      `?client_id=70242546752-r2a8uqr82v7o89ij6mh58oq2cfujautq.apps.googleusercontent.com` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      '&response_type=token' +
      '&scope=https://www.googleapis.com/auth/calendar.readonly';

    // Open Google login
    const result = await AuthSession.startAsync({
      authUrl,
    });

    // Success case
    if (result.type === 'success') {
      onLogin(result.params.access_token);
    }
  };

  return (
    <View style={{ marginTop: 100, alignItems: 'center' }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Multi Calendar App
      </Text>
      <Button title="Login with Google" onPress={handleLogin} />
    </View>
  );
}
