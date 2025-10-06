import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import ResetPasswordScreen from './ResetPasswordScreen';

const PasswordResetDemo: React.FC = () => {
  const { colors } = useTheme();
  const [currentScreen, setCurrentScreen] = useState<'demo' | 'forgot' | 'reset'>('demo');
  const [resetEmail, setResetEmail] = useState('');

  const handleForgotPassword = async (email: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setResetEmail(email);
    return true;
  };

  const handleResetPassword = async (password: string, confirmPassword: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    return true;
  };

  const handleNavigateToReset = (email: string) => {
    setResetEmail(email);
    setCurrentScreen('reset');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      padding: 24,
      justifyContent: 'center',
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: 16,
    },
    subtitle: {
      fontSize: 16,
      color: colors.text,
      textAlign: 'center',
      marginBottom: 32,
      lineHeight: 24,
    },
    button: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginBottom: 16,
    },
    buttonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    secondaryButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    secondaryButtonText: {
      color: colors.textDark,
      fontSize: 16,
      fontWeight: '600',
    },
    infoContainer: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      marginTop: 24,
    },
    infoTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    infoText: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
    },
  });

  if (currentScreen === 'forgot') {
    return (
      <ForgotPasswordScreen
        onBack={() => setCurrentScreen('demo')}
        onResetPassword={handleForgotPassword}
        onNavigateToReset={handleNavigateToReset}
      />
    );
  }

  if (currentScreen === 'reset') {
    return (
      <ResetPasswordScreen
        email={resetEmail}
        onBack={() => setCurrentScreen('forgot')}
        onResetPassword={handleResetPassword}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.title}>Şifre Sıfırlama Demo</Text>
        <Text style={styles.subtitle}>
          Bu demo, şifre sıfırlama akışını test etmenizi sağlar. 
          Gerçek e-posta gönderilmez, sadece simülasyon yapılır.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setCurrentScreen('forgot')}
        >
          <Text style={styles.buttonText}>Şifremi Unuttum</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => {
            setResetEmail('demo@example.com');
            setCurrentScreen('reset');
          }}
        >
          <Text style={styles.secondaryButtonText}>Şifre Sıfırlama Ekranı</Text>
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>Demo Özellikleri:</Text>
          <Text style={styles.infoText}>
            • E-posta doğrulama{'\n'}
            • Şifre güçlülük kontrolü{'\n'}
            • Şifre eşleşme kontrolü{'\n'}
            • Adım adım rehberlik{'\n'}
            • Gerçekçi simülasyon
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PasswordResetDemo;
