import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { User, EditProfileData } from '../types';

interface EditProfileScreenProps {
  user: User;
  onSave: (data: EditProfileData) => Promise<boolean>;
  onCancel: () => void;
}

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({
  user,
  onSave,
  onCancel,
}) => {
  const { colors } = useTheme();
  const [formData, setFormData] = useState<EditProfileData>({
    name: user.name,
    bio: user.bio || '',
    university: user.university || '',
    class: user.class || '',
    year: user.year || new Date().getFullYear(),
    avatar: user.avatar,
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: keyof EditProfileData, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImagePicker = () => {
    Alert.alert(
      'Profil Fotoğrafı',
      'Profil fotoğrafı değiştirme özelliği yakında eklenecek',
      [
        { text: 'İptal', style: 'cancel' },
        { text: 'Tamam', style: 'default' }
      ]
    );
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      Alert.alert('Hata', 'Lütfen adınızı girin');
      return;
    }

    setIsLoading(true);
    try {
      const success = await onSave(formData);
      if (success) {
        Alert.alert('Başarılı', 'Profiliniz başarıyla güncellendi!');
        onCancel();
      } else {
        Alert.alert('Hata', 'Profil güncellenirken bir hata oluştu');
      }
    } catch (error) {
      Alert.alert('Hata', 'Profil güncellenirken bir hata oluştu');
    } finally {
      setIsLoading(false);
    }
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
      justifyContent: 'space-between',
    },
    headerTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textDark,
    },
    cancelButton: {
      padding: 8,
    },
    cancelText: {
      fontSize: 16,
      color: colors.textLight,
    },
    saveButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
    },
    saveText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    content: {
      flex: 1,
      padding: 16,
    },
    avatarSection: {
      alignItems: 'center',
      marginBottom: 32,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: colors.gray[200],
      marginBottom: 12,
    },
    changePhotoButton: {
      backgroundColor: colors.backgroundSecondary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    changePhotoText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: '500',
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
    required: {
      color: colors.error,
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
    textArea: {
      height: 80,
      textAlignVertical: 'top',
    },
    yearInput: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      fontSize: 16,
      backgroundColor: colors.backgroundSecondary,
      color: colors.textDark,
    },
    saveButtonContainer: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 20,
    },
    saveButtonText: {
      color: colors.white,
      fontSize: 18,
      fontWeight: '600',
    },
    disabledButton: {
      backgroundColor: colors.gray[300],
    },
    disabledText: {
      color: colors.gray[500],
    },
  });

  const isFormValid = formData.name.trim();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.cancelText}>İptal</Text>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Profili Düzenle</Text>
        
        <TouchableOpacity 
          style={[styles.saveButton, !isFormValid && styles.disabledButton]}
          onPress={handleSave}
          disabled={!isFormValid || isLoading}
        >
          <Text style={[styles.saveText, !isFormValid && styles.disabledText]}>
            {isLoading ? 'Kaydediliyor...' : 'Kaydet'}
          </Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.content}>
          <View style={styles.avatarSection}>
            <Image source={{ uri: formData.avatar }} style={styles.avatar} />
            <TouchableOpacity style={styles.changePhotoButton} onPress={handleImagePicker}>
              <Text style={styles.changePhotoText}>Fotoğrafı Değiştir</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>
              Ad Soyad <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Adınızı ve soyadınızı girin"
              placeholderTextColor={colors.textLight}
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
              maxLength={50}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Hakkında</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Kendiniz hakkında kısa bir açıklama yazın..."
              placeholderTextColor={colors.textLight}
              value={formData.bio}
              onChangeText={(value) => handleInputChange('bio', value)}
              multiline
              textAlignVertical="top"
              maxLength={200}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Üniversite</Text>
            <TextInput
              style={styles.input}
              placeholder="Üniversite adını girin"
              placeholderTextColor={colors.textLight}
              value={formData.university}
              onChangeText={(value) => handleInputChange('university', value)}
              maxLength={100}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Sınıf</Text>
            <TextInput
              style={styles.input}
              placeholder="Sınıfınızı girin (örn: 3. Sınıf)"
              placeholderTextColor={colors.textLight}
              value={formData.class}
              onChangeText={(value) => handleInputChange('class', value)}
              maxLength={20}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Mezuniyet Yılı</Text>
            <TextInput
              style={styles.yearInput}
              placeholder="Mezuniyet yılınızı girin"
              placeholderTextColor={colors.textLight}
              value={formData.year?.toString()}
              onChangeText={(value) => handleInputChange('year', parseInt(value) || new Date().getFullYear())}
              keyboardType="numeric"
              maxLength={4}
            />
          </View>

          <View style={styles.saveButtonContainer}>
            <Text style={styles.saveButtonText}>
              {isLoading ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditProfileScreen;
