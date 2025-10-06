import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  BackHandler,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { User, Post, EditProfileData } from '../types';
import ThemeToggle from '../components/ThemeToggle';
import EditProfileScreen from './EditProfileScreen';
import CreatePostScreen from './CreatePostScreen';
import UserListScreen from './UserListScreen';
import PostDetailScreen from './PostDetailScreen';

// Mock data
const mockUser: User = {
  id: '1',
  name: 'Ahmet Yılmaz',
  email: 'ahmet@example.com',
  avatar: 'https://via.placeholder.com/100',
  bio: 'Computer Science öğrencisi. Matematik ve programlama tutkunu.',
  university: 'İstanbul Teknik Üniversitesi',
  class: '3. Sınıf',
  year: 2024,
  followers: 150,
  following: 75,
  posts: 23,
};

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'Calculus I - Limit Konusu',
    content: 'Limit konusunda önemli notlar...',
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
];

const ProfileScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'drafts'>('posts');
  const [user, setUser] = useState<User>(mockUser);
  const [posts] = useState<Post[]>(mockPosts);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showUserList, setShowUserList] = useState<'followers' | 'following' | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showPostDetail, setShowPostDetail] = useState(false);

  const handleEditProfile = () => {
    setShowEditProfile(true);
  };

  const handleSaveProfile = async (data: EditProfileData): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update user data
    setUser(prev => ({
      ...prev,
      ...data
    }));
    
    return true;
  };

  const handleCancelEdit = () => {
    setShowEditProfile(false);
  };

  const handleFollow = () => {
    Alert.alert('Bilgi', 'Takip özelliği yakında eklenecek');
  };

  const handleCreatePost = () => {
    setShowCreatePost(true);
  };

  const handleBackFromCreatePost = () => {
    setShowCreatePost(false);
  };

  const handleFollowersPress = () => {
    setShowUserList('followers');
  };

  const handleFollowingPress = () => {
    setShowUserList('following');
  };

  const handleBackFromUserList = () => {
    setShowUserList(null);
  };

  const handlePostPress = (post: Post) => {
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleBackFromPostDetail = () => {
    setShowPostDetail(false);
    setSelectedPost(null);
  };

  // Android geri tuşu için
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      // Eğer herhangi bir modal/screen açıksa
      if (showPostDetail) {
        handleBackFromPostDetail();
        return true; // Event'i consume et
      }
      if (showUserList) {
        handleBackFromUserList();
        return true;
      }
      if (showCreatePost) {
        handleBackFromCreatePost();
        return true;
      }
      if (showEditProfile) {
        handleCancelEdit();
        return true;
      }
      return false; // Default geri davranışı
    });

    return () => backHandler.remove();
  }, [showPostDetail, showUserList, showCreatePost, showEditProfile]);

  const renderTabButton = (tab: 'posts' | 'saved' | 'drafts', label: string, count: number) => {
    const isActive = activeTab === tab;
    
    const styles = StyleSheet.create({
      tabButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 2,
        borderBottomColor: isActive ? colors.primary : 'transparent',
      },
      tabText: {
        fontSize: 16,
        fontWeight: isActive ? '600' : '400',
        color: isActive ? colors.primary : colors.textLight,
      },
      tabCount: {
        fontSize: 12,
        color: colors.textLight,
        marginTop: 2,
      },
    });

    return (
      <TouchableOpacity
        style={styles.tabButton}
        onPress={() => setActiveTab(tab)}
      >
        <Text style={styles.tabText}>{label}</Text>
        <Text style={styles.tabCount}>{count}</Text>
      </TouchableOpacity>
    );
  };

  const renderPost = (post: Post) => {
    const styles = StyleSheet.create({
      postContainer: {
        backgroundColor: colors.background,
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: 12,
        padding: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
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
        marginBottom: 12,
      },
      postMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      courseTag: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '500',
        backgroundColor: colors.primary + '20',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
      },
      postStats: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 16,
      },
      statText: {
        fontSize: 12,
        color: colors.textLight,
        marginLeft: 4,
      },
    });

    return (
      <TouchableOpacity 
        style={styles.postContainer}
        onPress={() => handlePostPress(post)}
        activeOpacity={0.8}
      >
        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={styles.postContent} numberOfLines={3}>
          {post.content}
        </Text>
        <View style={styles.postMeta}>
          <Text style={styles.courseTag}>{post.course}</Text>
          <View style={styles.postStats}>
            <View style={styles.statItem}>
              <Text style={styles.statText}>❤️ {post.likes}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statText}>💬 {post.comments}</Text>
            </View>
          </View>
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
      paddingTop: 16,
      paddingBottom: 16,
      paddingHorizontal: 16,
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.textDark,
    },
    profileContainer: {
      alignItems: 'center',
      marginBottom: 20,
    },
    avatarContainer: {
      alignItems: 'center',
      marginBottom: 16,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: colors.gray[200],
    },
    editButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderWidth: 1,
      borderColor: colors.border,
    },
    editButtonText: {
      color: colors.primary,
      fontSize: 14,
      fontWeight: '600',
    },
    userInfo: {
      alignItems: 'center',
      paddingHorizontal: 20,
    },
    userName: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textDark,
      marginBottom: 4,
    },
    userBio: {
      fontSize: 13,
      color: colors.text,
      textAlign: 'center',
      lineHeight: 18,
      marginBottom: 12,
    },
    userDetails: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
    },
    detailItem: {
      alignItems: 'center',
      marginHorizontal: 16,
    },
    detailNumber: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textDark,
    },
    detailLabel: {
      fontSize: 12,
      color: colors.textLight,
      marginTop: 2,
    },
    university: {
      fontSize: 14,
      color: colors.textLight,
      textAlign: 'center',
    },
    actionButtons: {
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    tabsContainer: {
      backgroundColor: colors.background,
      flexDirection: 'row',
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    content: {
      flex: 1,
    },
    emptyState: {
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
    createButton: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      backgroundColor: colors.primary,
      borderRadius: 30,
      width: 60,
      height: 60,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    createButtonText: {
      color: colors.white,
      fontSize: 24,
      fontWeight: 'bold',
    },
  });

  if (showPostDetail && selectedPost) {
    return (
      <PostDetailScreen
        post={selectedPost}
        onBack={handleBackFromPostDetail}
        onLike={(postId) => console.log('Like post:', postId)}
        onSave={(postId) => console.log('Save post:', postId)}
        onShare={(postId) => console.log('Share post:', postId)}
      />
    );
  }

  if (showUserList) {
    return (
      <UserListScreen
        type={showUserList}
        userId={user.id}
        onBack={handleBackFromUserList}
        onUserPress={(selectedUser) => {
          console.log('User pressed:', selectedUser.name);
          // Navigate to user profile
        }}
      />
    );
  }

  if (showCreatePost) {
    return (
      <CreatePostScreen
        navigation={{
          goBack: handleBackFromCreatePost,
          navigate: () => {},
        }}
      />
    );
  }

  if (showEditProfile) {
    return (
      <EditProfileScreen
        user={user}
        onSave={handleSaveProfile}
        onCancel={handleCancelEdit}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Profil</Text>
          <ThemeToggle />
        </View>
        
        <View style={styles.profileContainer}>
          <View style={styles.avatarContainer}>
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          </View>
          
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userBio}>{user.bio}</Text>
            
            <View style={styles.userDetails}>
              <View style={styles.detailItem}>
                <Text style={styles.detailNumber}>{user.posts}</Text>
                <Text style={styles.detailLabel}>Paylaşım</Text>
              </View>
              <TouchableOpacity 
                style={styles.detailItem}
                onPress={handleFollowersPress}
              >
                <Text style={styles.detailNumber}>{user.followers}</Text>
                <Text style={styles.detailLabel}>Takipçi</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.detailItem}
                onPress={handleFollowingPress}
              >
                <Text style={styles.detailNumber}>{user.following}</Text>
                <Text style={styles.detailLabel}>Takip</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.university}>
              {user.university} • {user.class}
            </Text>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Text style={styles.editButtonText}>Profili Düzenle</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tabsContainer}>
        {renderTabButton('posts', 'Paylaşımlar', user.posts)}
        {renderTabButton('saved', 'Kaydedilen', 12)}
        {renderTabButton('drafts', 'Taslaklar', 3)}
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 20 }}>
        {activeTab === 'posts' && (
          <>
            {posts.map((post) => renderPost(post))}
            {posts.length === 0 && (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  Henüz paylaşım yok. İlk paylaşımını yap!
                </Text>
              </View>
            )}
          </>
        )}
        
        {activeTab === 'saved' && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Kaydedilen içerikler burada görünecek.
            </Text>
          </View>
        )}
        
        {activeTab === 'drafts' && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              Taslak içerikler burada görünecek.
            </Text>
          </View>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.createButton} onPress={handleCreatePost}>
        <Text style={styles.createButtonText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default ProfileScreen;
