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
import CreatePostScreen from './CreatePostScreen';

const CreatePostDemo: React.FC = () => {
  const { colors } = useTheme();
  const [showCreatePost, setShowCreatePost] = useState(false);

  const handleCreatePost = async (postData: any) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    Alert.alert('Başarılı', 'Not başarıyla oluşturuldu!');
    setShowCreatePost(false);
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
    featuresContainer: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      padding: 16,
      marginTop: 24,
    },
    featuresTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 12,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    featureIcon: {
      fontSize: 16,
      marginRight: 8,
    },
    featureText: {
      fontSize: 14,
      color: colors.text,
      flex: 1,
    },
  });

  if (showCreatePost) {
    return (
      <CreatePostScreen
        navigation={{
          goBack: () => setShowCreatePost(false),
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.title}>Gelişmiş Not Ekleme</Text>
        <Text style={styles.subtitle}>
          Bu demo, gelişmiş not ekleme özelliklerini test etmenizi sağlar. 
          Kamera, PDF, Word belgeleri ve daha fazlasını ekleyebilirsiniz.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setShowCreatePost(true)}
        >
          <Text style={styles.buttonText}>Not Ekleme Sayfasını Aç</Text>
        </TouchableOpacity>

        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Özellikler:</Text>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📝</Text>
            <Text style={styles.featureText}>Başlık ve içerik girişi</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📚</Text>
            <Text style={styles.featureText}>Ders seçimi (dropdown ile)</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📷</Text>
            <Text style={styles.featureText}>Kameradan fotoğraf çekme</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🖼️</Text>
            <Text style={styles.featureText}>Galeriden resim seçme</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📄</Text>
            <Text style={styles.featureText}>PDF belgesi ekleme</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📝</Text>
            <Text style={styles.featureText}>Word belgesi ekleme</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🗂️</Text>
            <Text style={styles.featureText}>Dosya yönetimi ve kaldırma</Text>
          </View>
          
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>✅</Text>
            <Text style={styles.featureText}>Form validasyonu</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CreatePostDemo;
