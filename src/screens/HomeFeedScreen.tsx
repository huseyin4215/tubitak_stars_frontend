import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Image,
  Alert,
  BackHandler,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { Post, User } from '../types';
import PostDetailScreen from './PostDetailScreen';
import SharePostScreen from './SharePostScreen';

// Mock data
const mockUser: User = {
  id: '1',
  name: 'Ahmet Yılmaz',
  email: 'ahmet@example.com',
  avatar: 'https://via.placeholder.com/40',
  bio: 'Computer Science Student',
  university: 'İTÜ',
  class: '3. Sınıf',
  year: 2024,
  followers: 150,
  following: 75,
  posts: 23,
};

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Calculus I - Limit Konusu Notları',
    content: 'Limit konusunda önemli formüller ve çözüm teknikleri...',
    images: ['https://via.placeholder.com/300x200'],
    course: 'Calculus I',
    author: mockUser,
    likes: 24,
    comments: 8,
    shares: 3,
    isLiked: false,
    isSaved: false,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    title: 'Linear Algebra - Vektör Uzayları',
    content: 'Vektör uzayları ve alt uzaylar konusunda detaylı notlar...',
    images: ['https://via.placeholder.com/300x200'],
    course: 'Linear Algebra',
    author: {
      ...mockUser,
      id: '2',
      name: 'Zeynep Kaya',
    },
    likes: 18,
    comments: 5,
    shares: 2,
    isLiked: true,
    isSaved: true,
    createdAt: '2024-01-14T15:45:00Z',
    updatedAt: '2024-01-14T15:45:00Z',
  },
];

const HomeFeedScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showShareScreen, setShowShareScreen] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const handleSave = (postId: string) => {
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, isSaved: !post.isSaved }
        : post
    ));
  };

  const handlePostPress = (post: Post) => {
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleComment = (post: Post) => {
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleShare = (post: Post) => {
    setSelectedPost(post);
    setShowShareScreen(true);
  };

  const handleBackFromDetail = () => {
    setShowPostDetail(false);
    setSelectedPost(null);
  };

  const handleBackFromShare = () => {
    setShowShareScreen(false);
    setSelectedPost(null);
  };

  // Android geri tuşu için
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showPostDetail) {
        handleBackFromDetail();
        return true;
      }
      if (showShareScreen) {
        handleBackFromShare();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [showPostDetail, showShareScreen]);

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    return `${Math.floor(diffInHours / 24)} gün önce`;
  };

  const renderPost = ({ item }: { item: Post }) => {
    const styles = StyleSheet.create({
      postContainer: {
        backgroundColor: colors.background,
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      },
      header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        paddingBottom: 12,
      },
      avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.gray[200],
      },
      userInfo: {
        flex: 1,
        marginLeft: 12,
      },
      userName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textDark,
      },
      courseTag: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '500',
        marginTop: 2,
      },
      timestamp: {
        fontSize: 12,
        color: colors.textLight,
        marginTop: 2,
      },
      content: {
        paddingHorizontal: 16,
        paddingBottom: 12,
      },
      title: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.textDark,
        marginBottom: 8,
      },
      description: {
        fontSize: 14,
        color: colors.text,
        lineHeight: 20,
        marginBottom: 12,
      },
      image: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        backgroundColor: colors.gray[200],
      },
      actions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingVertical: 12,
        borderTopWidth: 1,
        borderTopColor: colors.border,
      },
      actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
      },
      actionText: {
        marginLeft: 6,
        fontSize: 14,
        color: colors.textLight,
      },
      likedText: {
        color: colors.primary,
        fontWeight: '600',
      },
      savedText: {
        color: colors.success,
        fontWeight: '600',
      },
    });

    return (
      <TouchableOpacity 
        style={styles.postContainer}
        onPress={() => handlePostPress(item)}
        activeOpacity={0.95}
      >
        <View style={styles.header}>
          <Image source={{ uri: item.author.avatar }} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{item.author.name}</Text>
            <Text style={styles.courseTag}>{item.course}</Text>
            <Text style={styles.timestamp}>{formatTime(item.createdAt)}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description} numberOfLines={3}>
            {item.content}
          </Text>
          {item.images && item.images.length > 0 && (
            <Image source={{ uri: item.images[0] }} style={styles.image} />
          )}
        </View>

        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleLike(item.id);
            }}
          >
            <Text style={styles.actionText}>
              {item.isLiked ? '❤️' : '🤍'} {item.likes}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleComment(item);
            }}
          >
            <Text style={styles.actionText}>💬 {item.comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleSave(item.id);
            }}
          >
            <Text style={[styles.actionText, item.isSaved && styles.savedText]}>
              {item.isSaved ? '🔖' : '📌'} Kaydet
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={(e) => {
              e.stopPropagation();
              handleShare(item);
            }}
          >
            <Text style={styles.actionText}>📤 Paylaş</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.backgroundSecondary,
    },
    header: {
      backgroundColor: colors.background,
      paddingTop: 50,
      paddingBottom: 16,
      paddingHorizontal: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.textDark,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
    },
    emptyText: {
      fontSize: 16,
      color: colors.textLight,
      textAlign: 'center',
      marginTop: 16,
    },
  });

  // Show Post Detail Screen
  if (showPostDetail && selectedPost) {
    return (
      <PostDetailScreen
        post={selectedPost}
        onBack={handleBackFromDetail}
        onLike={(postId) => handleLike(postId)}
        onSave={(postId) => handleSave(postId)}
        onShare={(postId) => {
          const post = posts.find(p => p.id === postId);
          if (post) handleShare(post);
        }}
      />
    );
  }

  // Show Share Screen
  if (showShareScreen && selectedPost) {
    return (
      <SharePostScreen
        post={selectedPost}
        onBack={handleBackFromShare}
      />
    );
  }

  // Show Main Feed
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ana Sayfa</Text>
      </View>

      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Henüz paylaşım yok. İlk paylaşımı sen yap!
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default HomeFeedScreen;
