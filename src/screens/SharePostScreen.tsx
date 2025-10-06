import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Share as RNShare,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { Post } from '../types';

interface SharePostScreenProps {
  post: Post;
  onBack: () => void;
}

interface Platform {
  id: string;
  name: string;
  icon: string;
  color: string;
  action: () => void;
}

const SharePostScreen: React.FC<SharePostScreenProps> = ({ post, onBack }) => {
  const { colors } = useTheme();
  const [customMessage, setCustomMessage] = useState('');
  const [isSharing, setIsSharing] = useState(false);

  const shareUrl = `https://libnote.app/post/${post.id}`;
  const defaultMessage = `${post.title}\n\n${post.content.substring(0, 100)}${post.content.length > 100 ? '...' : ''}\n\nDers: ${post.course}\n\n${shareUrl}`;

  const handleNativeShare = async () => {
    try {
      const message = customMessage || defaultMessage;
      const result = await RNShare.share({
        message: message,
        title: post.title,
      });

      if (result.action === RNShare.sharedAction) {
        Alert.alert('Başarılı', 'İçerik başarıyla paylaşıldı!');
        onBack();
      }
    } catch (error) {
      Alert.alert('Hata', 'Paylaşım sırasında bir hata oluştu');
    }
  };

  const handleWhatsAppShare = async () => {
    setIsSharing(true);
    try {
      const message = encodeURIComponent(customMessage || defaultMessage);
      const url = `whatsapp://send?text=${message}`;
      const canOpen = await Linking.canOpenURL(url);
      
      if (canOpen) {
        await Linking.openURL(url);
        Alert.alert('Başarılı', 'WhatsApp\'a yönlendiriliyorsunuz');
      } else {
        Alert.alert('Hata', 'WhatsApp yüklü değil');
      }
    } catch (error) {
      Alert.alert('Hata', 'WhatsApp ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleTwitterShare = async () => {
    setIsSharing(true);
    try {
      const text = encodeURIComponent(customMessage || `${post.title}\n\n#LibNote #${post.course.replace(/\s/g, '')}`);
      const url = encodeURIComponent(shareUrl);
      const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
      
      const canOpen = await Linking.canOpenURL(twitterUrl);
      if (canOpen) {
        await Linking.openURL(twitterUrl);
      } else {
        Alert.alert('Hata', 'Twitter açılamadı');
      }
    } catch (error) {
      Alert.alert('Hata', 'Twitter ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleFacebookShare = async () => {
    setIsSharing(true);
    try {
      const url = encodeURIComponent(shareUrl);
      const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      
      const canOpen = await Linking.canOpenURL(facebookUrl);
      if (canOpen) {
        await Linking.openURL(facebookUrl);
      } else {
        Alert.alert('Hata', 'Facebook açılamadı');
      }
    } catch (error) {
      Alert.alert('Hata', 'Facebook ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleLinkedInShare = async () => {
    setIsSharing(true);
    try {
      const url = encodeURIComponent(shareUrl);
      const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
      
      const canOpen = await Linking.canOpenURL(linkedInUrl);
      if (canOpen) {
        await Linking.openURL(linkedInUrl);
      } else {
        Alert.alert('Hata', 'LinkedIn açılamadı');
      }
    } catch (error) {
      Alert.alert('Hata', 'LinkedIn ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleTelegramShare = async () => {
    setIsSharing(true);
    try {
      const message = encodeURIComponent(customMessage || defaultMessage);
      const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${message}`;
      
      const canOpen = await Linking.canOpenURL(telegramUrl);
      if (canOpen) {
        await Linking.openURL(telegramUrl);
      } else {
        Alert.alert('Hata', 'Telegram açılamadı');
      }
    } catch (error) {
      Alert.alert('Hata', 'Telegram ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleEmailShare = async () => {
    setIsSharing(true);
    try {
      const subject = encodeURIComponent(post.title);
      const body = encodeURIComponent(customMessage || defaultMessage);
      const emailUrl = `mailto:?subject=${subject}&body=${body}`;
      
      const canOpen = await Linking.canOpenURL(emailUrl);
      if (canOpen) {
        await Linking.openURL(emailUrl);
      } else {
        Alert.alert('Hata', 'E-posta uygulaması açılamadı');
      }
    } catch (error) {
      Alert.alert('Hata', 'E-posta ile paylaşım başarısız oldu');
    } finally {
      setIsSharing(false);
    }
  };

  const handleCopyLink = () => {
    // Simulated copy to clipboard
    Alert.alert('Başarılı', 'Link kopyalandı!', [
      { text: 'Tamam', onPress: onBack }
    ]);
  };

  const platforms: Platform[] = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      icon: '💬',
      color: '#25D366',
      action: handleWhatsAppShare,
    },
    {
      id: 'twitter',
      name: 'Twitter',
      icon: '🐦',
      color: '#1DA1F2',
      action: handleTwitterShare,
    },
    {
      id: 'facebook',
      name: 'Facebook',
      icon: '👥',
      color: '#1877F2',
      action: handleFacebookShare,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: '💼',
      color: '#0A66C2',
      action: handleLinkedInShare,
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: '✈️',
      color: '#0088cc',
      action: handleTelegramShare,
    },
    {
      id: 'email',
      name: 'E-posta',
      icon: '📧',
      color: '#EA4335',
      action: handleEmailShare,
    },
  ];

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
      padding: 16,
    },
    postPreview: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: colors.border,
    },
    postTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    postContent: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
      marginBottom: 8,
    },
    postCourse: {
      fontSize: 12,
      color: colors.primary,
      fontWeight: '500',
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 12,
    },
    messageInput: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      padding: 16,
      fontSize: 14,
      color: colors.textDark,
      backgroundColor: colors.backgroundSecondary,
      marginBottom: 24,
      height: 100,
      textAlignVertical: 'top',
    },
    platformsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 24,
    },
    platformButton: {
      width: '31%',
      aspectRatio: 1,
      marginRight: '3.5%',
      marginBottom: 16,
      borderRadius: 12,
      backgroundColor: colors.backgroundSecondary,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    platformIcon: {
      fontSize: 32,
      marginBottom: 8,
    },
    platformName: {
      fontSize: 12,
      color: colors.textDark,
      fontWeight: '500',
      textAlign: 'center',
    },
    actionButtons: {
      flexDirection: 'row',
      gap: 12,
    },
    shareButton: {
      flex: 1,
      backgroundColor: colors.primary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
    },
    shareButtonText: {
      color: colors.white,
      fontSize: 16,
      fontWeight: '600',
    },
    copyButton: {
      flex: 1,
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
    },
    copyButtonText: {
      color: colors.textDark,
      fontSize: 16,
      fontWeight: '600',
    },
    disabledButton: {
      opacity: 0.5,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Paylaş</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.postPreview}>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text style={styles.postContent} numberOfLines={3}>
            {post.content}
          </Text>
          <Text style={styles.postCourse}>Ders: {post.course}</Text>
        </View>

        <Text style={styles.sectionTitle}>Özel Mesaj (İsteğe bağlı)</Text>
        <TextInput
          style={styles.messageInput}
          placeholder="Paylaşırken eklemek istediğiniz mesajı yazın..."
          placeholderTextColor={colors.textLight}
          value={customMessage}
          onChangeText={setCustomMessage}
          multiline
          maxLength={500}
        />

        <Text style={styles.sectionTitle}>Platformlar</Text>
        <View style={styles.platformsGrid}>
          {platforms.map((platform) => (
            <TouchableOpacity
              key={platform.id}
              style={styles.platformButton}
              onPress={platform.action}
              disabled={isSharing}
            >
              <Text style={styles.platformIcon}>{platform.icon}</Text>
              <Text style={styles.platformName}>{platform.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={[styles.shareButton, isSharing && styles.disabledButton]}
            onPress={handleNativeShare}
            disabled={isSharing}
          >
            <Text style={styles.shareButtonText}>
              {isSharing ? 'Paylaşılıyor...' : 'Diğer Uygulamalar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.copyButton}
            onPress={handleCopyLink}
          >
            <Text style={styles.copyButtonText}>Link Kopyala</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SharePostScreen;
