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

interface ResetPasswordScreenProps {
  onBack: () => void;
  onResetPassword: (password: string, confirmPassword: string) => Promise<boolean>;
  email?: string;
}

const ResetPasswordScreen: React.FC<ResetPasswordScreenProps> = ({
  onBack,
  onResetPassword,
  email,
}) => {
  const { colors } = useTheme();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validatePassword = (password: string) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return {
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumbers,
      hasSpecialChar,
    };
  };

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      Alert.alert('Hata', 'Şifre en az 8 karakter olmalı ve büyük harf, küçük harf, rakam ve özel karakter içermelidir');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Hata', 'Şifreler eşleşmiyor');
      return;
    }

    setIsLoading(true);
    try {
      const success = await onResetPassword(password, confirmPassword);
      if (success) {
        Alert.alert(
          'Başarılı', 
          'Şifreniz başarıyla sıfırlandı! Artık yeni şifrenizle giriş yapabilirsiniz.',
          [{ text: 'Tamam', onPress: onBack }]
        );
      } else {
        Alert.alert('Hata', 'Şifre sıfırlanırken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch (error) {
      Alert.alert('Hata', 'Şifre sıfırlanırken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setIsLoading(false);
    }
  };

  const passwordValidation = validatePassword(password);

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
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    inputWrapper: {
      position: 'relative',
    },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      paddingRight: 50,
      fontSize: 16,
      backgroundColor: colors.backgroundSecondary,
      color: colors.textDark,
    },
    focusedInput: {
      borderColor: colors.primary,
    },
    passwordToggle: {
      position: 'absolute',
      right: 16,
      top: 16,
      padding: 4,
    },
    passwordToggleText: {
      fontSize: 16,
      color: colors.textLight,
    },
    validationContainer: {
      marginTop: 8,
    },
    validationItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
    },
    validationIcon: {
      fontSize: 12,
      marginRight: 8,
    },
    validationText: {
      fontSize: 12,
      color: colors.textLight,
    },
    validationTextValid: {
      color: colors.success,
    },
    resetButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 20,
    },
    resetButtonDisabled: {
      backgroundColor: colors.gray[300],
    },
    resetButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    resetButtonTextDisabled: {
      color: colors.gray[500],
    },
    backToLoginButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 16,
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
  });

  const isFormValid = password && confirmPassword && passwordValidation.isValid && password === confirmPassword;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Yeni Şifre Belirle</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🔑</Text>
            <Text style={styles.title}>Yeni Şifrenizi Belirleyin</Text>
            <Text style={styles.subtitle}>
              {email && `E-posta: ${email}`}
              {'\n'}Güvenliğiniz için güçlü bir şifre seçin.
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Yeni Şifre</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={[styles.input, password && passwordValidation.isValid && styles.focusedInput]}
                placeholder="Yeni şifrenizi girin"
                placeholderTextColor={colors.textLight}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.passwordToggleText}>
                  {showPassword ? '🙈' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
            
            {password && (
              <View style={styles.validationContainer}>
                <View style={styles.validationItem}>
                  <Text style={styles.validationIcon}>
                    {passwordValidation.minLength ? '✅' : '❌'}
                  </Text>
                  <Text style={[
                    styles.validationText,
                    passwordValidation.minLength && styles.validationTextValid
                  ]}>
                    En az 8 karakter
                  </Text>
                </View>
                <View style={styles.validationItem}>
                  <Text style={styles.validationIcon}>
                    {passwordValidation.hasUpperCase ? '✅' : '❌'}
                  </Text>
                  <Text style={[
                    styles.validationText,
                    passwordValidation.hasUpperCase && styles.validationTextValid
                  ]}>
                    Büyük harf (A-Z)
                  </Text>
                </View>
                <View style={styles.validationItem}>
                  <Text style={styles.validationIcon}>
                    {passwordValidation.hasLowerCase ? '✅' : '❌'}
                  </Text>
                  <Text style={[
                    styles.validationText,
                    passwordValidation.hasLowerCase && styles.validationTextValid
                  ]}>
                    Küçük harf (a-z)
                  </Text>
                </View>
                <View style={styles.validationItem}>
                  <Text style={styles.validationIcon}>
                    {passwordValidation.hasNumbers ? '✅' : '❌'}
                  </Text>
                  <Text style={[
                    styles.validationText,
                    passwordValidation.hasNumbers && styles.validationTextValid
                  ]}>
                    Rakam (0-9)
                  </Text>
                </View>
                <View style={styles.validationItem}>
                  <Text style={styles.validationIcon}>
                    {passwordValidation.hasSpecialChar ? '✅' : '❌'}
                  </Text>
                  <Text style={[
                    styles.validationText,
                    passwordValidation.hasSpecialChar && styles.validationTextValid
                  ]}>
                    Özel karakter (!@#$%^&*)
                  </Text>
                </View>
              </View>
            )}
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Şifreyi Onayla</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={[styles.input, confirmPassword && password === confirmPassword && styles.focusedInput]}
                placeholder="Şifrenizi tekrar girin"
                placeholderTextColor={colors.textLight}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity
                style={styles.passwordToggle}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Text style={styles.passwordToggleText}>
                  {showConfirmPassword ? '🙈' : '👁️'}
                </Text>
              </TouchableOpacity>
            </View>
            {confirmPassword && password !== confirmPassword && (
              <Text style={[styles.validationText, { color: colors.error, marginTop: 4 }]}>
                Şifreler eşleşmiyor
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={[styles.resetButton, (!isFormValid || isLoading) && styles.resetButtonDisabled]}
            onPress={handleResetPassword}
            disabled={!isFormValid || isLoading}
          >
            <Text style={[
              styles.resetButtonText,
              (!isFormValid || isLoading) && styles.resetButtonTextDisabled
            ]}>
              {isLoading ? 'Sıfırlanıyor...' : 'Şifreyi Sıfırla'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backToLoginButton} onPress={onBack}>
            <Text style={styles.backToLoginText}>Giriş Sayfasına Dön</Text>
          </TouchableOpacity>

          <Text style={styles.helpText}>
            Şifre sıfırlama işlemi ile ilgili sorun mu yaşıyorsunuz?{' '}
            <Text style={styles.helpLink}>Yardım alın</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ResetPasswordScreen;
