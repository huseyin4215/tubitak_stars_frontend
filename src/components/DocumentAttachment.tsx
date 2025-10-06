import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { DocumentAttachment as DocumentAttachmentType } from '../types';

interface DocumentAttachmentProps {
  attachment: DocumentAttachmentType;
  onRemove?: (attachmentId: string) => void;
  onPress?: (attachment: DocumentAttachmentType) => void;
  showRemoveButton?: boolean;
}

const DocumentAttachment: React.FC<DocumentAttachmentProps> = ({
  attachment,
  onRemove,
  onPress,
  showRemoveButton = true,
}) => {
  const { colors } = useTheme();

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return '📄';
      case 'word':
        return '📝';
      case 'image':
        return '🖼️';
      default:
        return '📎';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      padding: 12,
      marginBottom: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    iconContainer: {
      width: 40,
      height: 40,
      borderRadius: 8,
      backgroundColor: colors.primary + '20',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    icon: {
      fontSize: 20,
    },
    content: {
      flex: 1,
    },
    fileName: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.textDark,
      marginBottom: 2,
    },
    fileSize: {
      fontSize: 12,
      color: colors.textLight,
    },
    removeButton: {
      padding: 8,
      marginLeft: 8,
    },
    removeText: {
      color: colors.error,
      fontSize: 16,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(attachment)}
      disabled={!onPress}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{getFileIcon(attachment.type)}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.fileName} numberOfLines={1}>
          {attachment.name}
        </Text>
        <Text style={styles.fileSize}>
          {formatFileSize(attachment.size)}
        </Text>
      </View>
      
      {showRemoveButton && onRemove && (
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => onRemove(attachment.id)}
        >
          <Text style={styles.removeText}>×</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default DocumentAttachment;
