import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { DocumentAttachment } from '../types';
import DocumentAttachmentComponent from './DocumentAttachment';

interface DocumentPickerProps {
  attachments: DocumentAttachment[];
  onAttachmentsChange: (attachments: DocumentAttachment[]) => void;
  maxAttachments?: number;
}

const DocumentPicker: React.FC<DocumentPickerProps> = ({
  attachments,
  onAttachmentsChange,
  maxAttachments = 5,
}) => {
  const { colors } = useTheme();
  const [showPicker, setShowPicker] = useState(false);

  const handleAddDocument = (type: 'camera' | 'gallery' | 'pdf' | 'word') => {
    // Simulate document selection
    const mockDocument: DocumentAttachment = {
      id: Date.now().toString(),
      name: `Document_${Date.now()}.${type === 'camera' || type === 'gallery' ? 'jpg' : type}`,
      type: type === 'camera' || type === 'gallery' ? 'image' : type,
      uri: `file://mock_${Date.now()}`,
      size: Math.floor(Math.random() * 1000000) + 100000,
      mimeType: type === 'camera' || type === 'gallery' ? 'image/jpeg' : `application/${type}`,
    };

    if (attachments.length >= maxAttachments) {
      Alert.alert('Uyarı', `En fazla ${maxAttachments} dosya ekleyebilirsiniz.`);
      return;
    }

    onAttachmentsChange([...attachments, mockDocument]);
    setShowPicker(false);
  };

  const handleRemoveAttachment = (attachmentId: string) => {
    onAttachmentsChange(attachments.filter(att => att.id !== attachmentId));
  };

  const handleAttachmentPress = (attachment: DocumentAttachment) => {
    Alert.alert(
      'Dosya Bilgisi',
      `Dosya: ${attachment.name}\nBoyut: ${(attachment.size / 1024).toFixed(1)} KB\nTür: ${attachment.type.toUpperCase()}`,
      [{ text: 'Tamam' }]
    );
  };

  const pickerOptions = [
    { id: 'camera', title: 'Kamera', icon: '📷', description: 'Fotoğraf çek' },
    { id: 'gallery', title: 'Galeri', icon: '🖼️', description: 'Galeriden seç' },
    { id: 'pdf', title: 'PDF', icon: '📄', description: 'PDF dosyası ekle' },
    { id: 'word', title: 'Word', icon: '📝', description: 'Word belgesi ekle' },
  ];

  const renderPickerOption = ({ item }: { item: typeof pickerOptions[0] }) => (
    <TouchableOpacity
      style={styles.pickerOption}
      onPress={() => handleAddDocument(item.id as any)}
    >
      <Text style={styles.pickerIcon}>{item.icon}</Text>
      <View style={styles.pickerContent}>
        <Text style={styles.pickerTitle}>{item.title}</Text>
        <Text style={styles.pickerDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const styles = StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    attachmentsList: {
      marginBottom: 12,
    },
    addButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      padding: 12,
      borderWidth: 1,
      borderColor: colors.border,
      borderStyle: 'dashed',
    },
    addButtonText: {
      fontSize: 14,
      color: colors.textLight,
      marginLeft: 8,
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
      maxHeight: '50%',
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.textDark,
      textAlign: 'center',
      marginBottom: 20,
    },
    pickerOption: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      borderRadius: 12,
      backgroundColor: colors.backgroundSecondary,
      marginBottom: 12,
    },
    pickerIcon: {
      fontSize: 24,
      marginRight: 16,
    },
    pickerContent: {
      flex: 1,
    },
    pickerTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.textDark,
      marginBottom: 2,
    },
    pickerDescription: {
      fontSize: 14,
      color: colors.textLight,
    },
    closeButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 20,
    },
    closeButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        Ekler ({attachments.length}/{maxAttachments})
      </Text>
      
      {attachments.length > 0 && (
        <View style={styles.attachmentsList}>
          {attachments.map((attachment) => (
            <DocumentAttachmentComponent
              key={attachment.id}
              attachment={attachment}
              onRemove={handleRemoveAttachment}
              onPress={handleAttachmentPress}
            />
          ))}
        </View>
      )}

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowPicker(true)}
        disabled={attachments.length >= maxAttachments}
      >
        <Text style={{ color: colors.textLight }}>+</Text>
        <Text style={styles.addButtonText}>
          {attachments.length >= maxAttachments 
            ? 'Maksimum dosya sayısına ulaşıldı'
            : 'Dosya Ekle'
          }
        </Text>
      </TouchableOpacity>

      <Modal
        visible={showPicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Dosya Ekle</Text>
            
            <FlatList
              data={pickerOptions}
              renderItem={renderPickerOption}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
            
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowPicker(false)}
            >
              <Text style={styles.closeButtonText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default DocumentPicker;
