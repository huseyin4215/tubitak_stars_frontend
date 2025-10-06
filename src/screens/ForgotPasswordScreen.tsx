import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import ResetPasswordScreen from './ResetPasswordScreen';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onResetPassword: (email: string) => Promise<boolean>;
  onNavigateToReset?: (email: string) => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onBack,
  onResetPassword,
  onNavigateToReset,
}) => {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleResetPassword = async () => {
    if (!email.trim()) {
      Alert.alert('Hata', 'Lütfen e-posta adresinizi girin');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Hata', 'Lütfen geçerli bir e-posta adresi girin');
      return;
    }

    setIsLoading(true);
    try {
      const success = await onResetPassword(email.trim());
      if (success) {
        setIsEmailSent(true);
      } else {
        Alert.alert('Hata', 'E-posta gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch (error) {
      Alert.alert('Hata', 'E-posta gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    await handleResetPassword();
  };

  const handleNavigateToReset = () => {
    if (onNavigateToReset) {
      onNavigateToReset(email);
    } else {
      setShowResetPassword(true);
    }
  };

  const handleResetPasswordSubmit = async (password: string, confirmPassword: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    return true;
  };

  const handleBackFromReset = () => {
    setShowResetPassword(false);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      backgroundColor: colors.background,
      paddingTop: 50,
      paddingBottom: 16,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      flexDirection: 'row',
      alignItems: 'center',
    },
    backButton: {
      padding: 8,
      marginRight: 12,
    },
    backText: {
      fontSize: 16,
      color: colors.primary,
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textDark,
      flex: 1,
    },
    content: {
      flex: 1,
      padding: 24,
    },
    iconContainer: {
      alignItems: 'center',
      marginBottom: 32,
    },
    icon: {
      fontSize: 64,
      marginBottom: 16,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
    },
    successTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.success,
      textAlign: 'center',
      marginBottom: 8,
    },
    successSubtitle: {
      fontSize: 16,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 24,
      marginBottom: 32,
    },
    inputContainer: {
      marginBottom: 24,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      fontSize: 16,
      backgroundColor: colors.backgroundSecondary,
      color: colors.textDark,
    },
    focusedInput: {
      borderColor: colors.primary,
    },
    resetButton: {
      backgroundColor: colors.success,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginBottom: 16,
    },
    resetButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    resendButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    resendButtonText: {
      color: colors.primary,
      fontSize: 16,
      fontWeight: '600',
    },
    backToLoginButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    backToLoginText: {
      color: colors.textDark,
      fontSize: 16,
      fontWeight: '600',
    },
    helpText: {
      fontSize: 14,
      color: colors.textLight,
      textAlign: 'center',
      lineHeight: 20,
      marginTop: 24,
    },
    helpLink: {
      color: colors.primary,
      fontWeight: '600',
    },
    stepsContainer: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      marginTop: 24,
    },
    stepsTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 12,
    },
    stepItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: 8,
    },
    stepNumber: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
      marginTop: 2,
    },
    stepNumberText: {
      color: colors.white,
      fontSize: 12,
      fontWeight: '600',
    },
    stepText: {
      flex: 1,
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
    },
  });

  if (showResetPassword) {
    return (
      <ResetPasswordScreen
        email={email}
        onBack={handleBackFromReset}
        onResetPassword={handleResetPasswordSubmit}
      />
    );
  }

  if (isEmailSent) {
    return (
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backText}>← Geri</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>E-posta Gönderildi</Text>
        </View>

        <ScrollView style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📧</Text>
            <Text style={styles.successTitle}>E-posta Gönderildi!</Text>
            <Text style={styles.successSubtitle}>
              {email} adresine şifre sıfırlama bağlantısı gönderildi. 
              Lütfen e-posta kutunuzu kontrol edin.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={handleNavigateToReset}
          >
            <Text style={styles.resetButtonText}>Şifreyi Sıfırla</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resendButton}
            onPress={handleResendEmail}
            disabled={isLoading}
          >
            <Text style={styles.resendButtonText}>
              {isLoading ? 'Gönderiliyor...' : 'E-postayı Tekrar Gönder'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backToLoginButton} onPress={onBack}>
            <Text style={styles.backToLoginText}>Giriş Sayfasına Dön</Text>
          </TouchableOpacity>

          <View style={styles.stepsContainer}>
            <Text style={styles.stepsTitle}>Sonraki Adımlar:</Text>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>
                E-posta kutunuzu kontrol edin (Spam klasörünü de kontrol etmeyi unutmayın)
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>
                E-postadaki "Şifremi Sıfırla" butonuna tıklayın
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>
                Yeni şifrenizi belirleyin ve giriş yapın
              </Text>
            </View>
          </View>

          <Text style={styles.helpText}>
            E-posta gelmedi mi?{' '}
            <Text style={styles.helpLink}>Yardım alın</Text>
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Şifremi Unuttum</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔐</Text>
            <Text style={styles.title}>Şifrenizi mi Unuttunuz?</Text>
            <Text style={styles.subtitle}>
              Endişelenmeyin! E-posta adresinizi girin, size şifre sıfırlama 
              bağlantısı gönderelim.
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>E-posta Adresi</Text>
            <TextInput
              style={[styles.input, email && validateEmail(email) && styles.focusedInput]}
              placeholder="ornek@email.com"
              placeholderTextColor={colors.textLight}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoFocus
            />
          </View>

          <TouchableOpacity
            style={[styles.resetButton, (!email.trim() || !validateEmail(email) || isLoading) && styles.resetButtonDisabled]}
            onPress={handleResetPassword}
            disabled={!email.trim() || !validateEmail(email) || isLoading}
          >
            <Text style={[
              styles.resetButtonText,
              (!email.trim() || !validateEmail(email) || isLoading) && styles.resetButtonTextDisabled
            ]}>
              {isLoading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backToLoginButton} onPress={onBack}>
            <Text style={styles.backToLoginText}>Giriş Sayfasına Dön</Text>
          </TouchableOpacity>

          <View style={styles.stepsContainer}>
            <Text style={styles.stepsTitle}>Nasıl Çalışır?</Text>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepText}>
                E-posta adresinizi girin ve "Sıfırlama Bağlantısı Gönder" butonuna tıklayın
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepText}>
                E-posta kutunuzu kontrol edin ve gelen bağlantıya tıklayın
              </Text>
            </View>
            <View style={styles.stepItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepText}>
                Yeni şifrenizi belirleyin ve giriş yapın
              </Text>
            </View>
          </View>

          <Text style={styles.helpText}>
            E-posta adresinizi hatırlamıyor musunuz?{' '}
            <Text style={styles.helpLink}>Yardım alın</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;
