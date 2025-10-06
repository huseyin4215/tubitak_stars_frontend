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
  Modal,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { CreatePostData, DocumentAttachment } from '../types';
import DocumentPicker from '../components/DocumentPicker';

interface CreatePostScreenProps {
  navigation: {
    goBack: () => void;
    navigate?: (screen: string) => void;
  };
}

const CreatePostScreen: React.FC<CreatePostScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const [formData, setFormData] = useState<CreatePostData>({
    title: '',
    content: '',
    course: '',
    images: [],
    documents: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showCourseDropdown, setShowCourseDropdown] = useState(false);
  const [showImagePicker, setShowImagePicker] = useState(false);

  const courses = [
    { id: '1', name: 'Calculus I', code: 'MATH101' },
    { id: '2', name: 'Calculus II', code: 'MATH102' },
    { id: '3', name: 'Linear Algebra', code: 'MATH201' },
    { id: '4', name: 'Physics I', code: 'PHYS101' },
    { id: '5', name: 'Physics II', code: 'PHYS102' },
    { id: '6', name: 'Data Structures', code: 'CS201' },
    { id: '7', name: 'Algorithms', code: 'CS301' },
    { id: '8', name: 'Computer Networks', code: 'CS401' },
    { id: '9', name: 'Database Systems', code: 'CS302' },
    { id: '10', name: 'Software Engineering', code: 'CS402' },
    { id: '11', name: 'Operating Systems', code: 'CS303' },
    { id: '12', name: 'Machine Learning', code: 'CS501' },
    { id: '13', name: 'Artificial Intelligence', code: 'CS502' },
    { id: '14', name: 'Web Development', code: 'CS403' },
    { id: '15', name: 'Mobile Development', code: 'CS404' },
  ];

  const handleInputChange = (field: keyof CreatePostData, value: string | string[] | DocumentAttachment[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImagePicker = () => {
    setShowImagePicker(true);
  };

  const handleAddImage = (source: 'camera' | 'gallery') => {
    // Simulate image selection
    const mockImage = `https://via.placeholder.com/300x200?text=${source === 'camera' ? 'Camera' : 'Gallery'}+${Date.now()}`;
    const newImages = [...(formData.images || []), mockImage];
    handleInputChange('images', newImages);
    setShowImagePicker(false);
  };

  const handleRemoveImage = (index: number) => {
    const newImages = formData.images?.filter((_, i) => i !== index) || [];
    handleInputChange('images', newImages);
  };

  const handleCourseSelect = (course: { id: string; name: string; code: string }) => {
    handleInputChange('course', course.name);
    setShowCourseDropdown(false);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.content.trim() || !formData.course.trim()) {
      Alert.alert('Hata', 'Lütfen tüm zorunlu alanları doldurun');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert('Başarılı', 'Notunuz başarıyla paylaşıldı!');
      navigation.goBack();
    }, 2000);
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
    submitButton: {
      backgroundColor: colors.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
    },
    submitText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    content: {
      flex: 1,
      padding: 16,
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
      height: 120,
      textAlignVertical: 'top',
    },
    courseSelector: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      backgroundColor: colors.backgroundSecondary,
      padding: 16,
    },
    courseButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    courseText: {
      fontSize: 16,
      color: colors.textDark,
    },
    coursePlaceholder: {
      fontSize: 16,
      color: colors.textLight,
    },
    courseDropdown: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      marginTop: 4,
      maxHeight: 200,
      zIndex: 1000,
    },
    courseItemText: {
      fontSize: 16,
      color: colors.textDark,
    },
    imageContainer: {
      marginBottom: 20,
    },
    imageGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginTop: 8,
    },
    imageItemContainer: {
      position: 'relative',
      marginRight: 8,
      marginBottom: 8,
    },
    imageItem: {
      width: 80,
      height: 80,
      borderRadius: 8,
      backgroundColor: colors.gray[200],
    },
    removeImageButton: {
      position: 'absolute',
      top: -5,
      right: -5,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: colors.error,
      justifyContent: 'center',
      alignItems: 'center',
    },
    removeImageText: {
      color: colors.white,
      fontSize: 12,
      fontWeight: 'bold',
    },
    addImageButton: {
      width: 80,
      height: 80,
      borderRadius: 8,
      borderWidth: 2,
      borderColor: colors.border,
      borderStyle: 'dashed',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
    },
    addImageText: {
      fontSize: 12,
      color: colors.textLight,
      textAlign: 'center',
    },
    submitButtonContainer: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 20,
    },
    submitButtonText: {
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
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    modalContent: {
      backgroundColor: colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 20,
      paddingBottom: 40,
      paddingHorizontal: 20,
      maxHeight: '70%',
    },
    imagePickerModal: {
      backgroundColor: colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 20,
      paddingBottom: 40,
      paddingHorizontal: 20,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.textDark,
    },
    closeButton: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: colors.gray[200],
      justifyContent: 'center',
      alignItems: 'center',
    },
    closeButtonText: {
      fontSize: 18,
      color: colors.textDark,
      fontWeight: 'bold',
    },
    courseItem: {
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    courseItemName: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.textDark,
      marginBottom: 4,
    },
    courseItemCode: {
      fontSize: 14,
      color: colors.textLight,
    },
    imagePickerOptions: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 20,
    },
    imagePickerOption: {
      alignItems: 'center',
      padding: 20,
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      minWidth: 120,
    },
    imagePickerIcon: {
      fontSize: 32,
      marginBottom: 8,
    },
    imagePickerText: {
      fontSize: 14,
      color: colors.textDark,
      fontWeight: '500',
    },
  });

  const isFormValid = formData.title.trim() && formData.content.trim() && formData.course.trim();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.header}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>İptal</Text>
        </TouchableOpacity>
        
        <Text style={styles.headerTitle}>Yeni Not</Text>
        
        <TouchableOpacity 
          style={[styles.submitButton, !isFormValid && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={!isFormValid || isLoading}
        >
          <Text style={[styles.submitText, !isFormValid && styles.disabledText]}>
            {isLoading ? 'Paylaşılıyor...' : 'Paylaş'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Başlık <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Notunuzun başlığını girin"
            placeholderTextColor={colors.textLight}
            value={formData.title}
            onChangeText={(value) => handleInputChange('title', value)}
            maxLength={100}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            Ders <Text style={styles.required}>*</Text>
          </Text>
          <View style={styles.courseSelector}>
            <TouchableOpacity 
              style={styles.courseButton}
              onPress={() => setShowCourseDropdown(true)}
            >
              <Text style={formData.course ? styles.courseText : styles.coursePlaceholder}>
                {formData.course || 'Ders seçin'}
              </Text>
              <Text style={{ color: colors.textLight }}>▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>
            İçerik <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Notunuzun içeriğini yazın..."
            placeholderTextColor={colors.textLight}
            value={formData.content}
            onChangeText={(value) => handleInputChange('content', value)}
            multiline
            textAlignVertical="top"
          />
        </View>

        <View style={styles.imageContainer}>
          <Text style={styles.label}>Resimler (İsteğe bağlı)</Text>
          <View style={styles.imageGrid}>
            {formData.images?.map((image, index) => (
              <View key={index} style={styles.imageItemContainer}>
                <Image source={{ uri: image }} style={styles.imageItem} />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => handleRemoveImage(index)}
                >
                  <Text style={styles.removeImageText}>×</Text>
                </TouchableOpacity>
              </View>
            ))}
            {(!formData.images || formData.images.length < 5) && (
              <TouchableOpacity style={styles.addImageButton} onPress={handleImagePicker}>
                <Text style={styles.addImageText}>+ Resim{'\n'}Ekle</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <DocumentPicker
          attachments={formData.documents || []}
          onAttachmentsChange={(documents) => handleInputChange('documents', documents)}
          maxAttachments={5}
        />

        <View style={styles.submitButtonContainer}>
          <Text style={styles.submitButtonText}>
            {isLoading ? 'Paylaşılıyor...' : 'Notu Paylaş'}
          </Text>
        </View>
      </ScrollView>

      {/* Course Selection Modal */}
      <Modal
        visible={showCourseDropdown}
        transparent
        animationType="slide"
        onRequestClose={() => setShowCourseDropdown(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ders Seçin</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCourseDropdown(false)}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            <FlatList
              data={courses}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.courseItem}
                  onPress={() => handleCourseSelect(item)}
                >
                  <View>
                    <Text style={styles.courseItemName}>{item.name}</Text>
                    <Text style={styles.courseItemCode}>{item.code}</Text>
                  </View>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>

      {/* Image Picker Modal */}
      <Modal
        visible={showImagePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowImagePicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.imagePickerModal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Resim Ekle</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowImagePicker(false)}
              >
                <Text style={styles.closeButtonText}>×</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.imagePickerOptions}>
              <TouchableOpacity
                style={styles.imagePickerOption}
                onPress={() => handleAddImage('camera')}
              >
                <Text style={styles.imagePickerIcon}>📷</Text>
                <Text style={styles.imagePickerText}>Kameradan Çek</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.imagePickerOption}
                onPress={() => handleAddImage('gallery')}
              >
                <Text style={styles.imagePickerIcon}>🖼️</Text>
                <Text style={styles.imagePickerText}>Galeriden Seç</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreatePostScreen;
