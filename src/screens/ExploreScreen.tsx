import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  RefreshControl,
  BackHandler,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { Post, TrendingTag, SearchResult, User } from '../types';
import UserCard from '../components/UserCard';
import NoteCard from '../components/NoteCard';

// Mock data
const mockTrendingTags: TrendingTag[] = [
  { id: '1', name: 'Calculus', count: 45, color: '#6366f1' },
  { id: '2', name: 'Physics', count: 32, color: '#10b981' },
  { id: '3', name: 'Linear Algebra', count: 28, color: '#f59e0b' },
  { id: '4', name: 'Data Structures', count: 24, color: '#ef4444' },
  { id: '5', name: 'Chemistry', count: 19, color: '#8b5cf6' },
  { id: '6', name: 'Biology', count: 15, color: '#06b6d4' },
];

const mockPopularPosts = [
  {
    id: '1',
    title: 'Advanced Calculus Techniques',
    course: 'Calculus II',
    author: 'Dr. Smith',
    likes: 156,
    views: 1200,
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: '2',
    title: 'Quantum Physics Fundamentals',
    course: 'Physics',
    author: 'Prof. Johnson',
    likes: 134,
    views: 980,
    image: 'https://via.placeholder.com/300x200',
  },
  {
    id: '3',
    title: 'Machine Learning Algorithms',
    course: 'Computer Science',
    author: 'Dr. Brown',
    likes: 98,
    views: 756,
    image: 'https://via.placeholder.com/300x200',
  },
];

const ExploreScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setShowSearchResults(false);
      return;
    }

    // Mock search results
    const mockSearchResults: SearchResult[] = [
      {
        id: '1',
        type: 'user',
        title: 'Ahmet Yılmaz',
        subtitle: 'Computer Science • 3. Sınıf',
        image: 'https://via.placeholder.com/50',
        metadata: {
          followers: 150,
          posts: 23,
        },
        user: {
          id: '1',
          name: 'Ahmet Yılmaz',
          email: 'ahmet@example.com',
          avatar: 'https://via.placeholder.com/50',
          bio: 'Computer Science öğrencisi',
          university: 'İTÜ',
          class: '3. Sınıf',
          year: 2024,
          followers: 150,
          following: 75,
          posts: 23,
        },
      },
      {
        id: '2',
        type: 'post',
        title: 'Calculus I - Limit Konusu',
        subtitle: 'Matematik • Dr. Smith',
        metadata: {
          course: 'Calculus I',
          likes: 24,
          comments: 8,
        },
        post: {
          id: '2',
          title: 'Calculus I - Limit Konusu',
          content: 'Limit konusunda önemli notlar ve örnekler...',
          course: 'Calculus I',
          author: {
            id: '2',
            name: 'Dr. Smith',
            email: 'smith@example.com',
            avatar: 'https://via.placeholder.com/50',
            followers: 500,
            following: 100,
            posts: 50,
          },
          likes: 24,
          comments: 8,
          shares: 3,
          isLiked: false,
          isSaved: false,
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z',
        },
      },
    ];

    setSearchResults(mockSearchResults);
    setShowSearchResults(true);
  };

  const handleTagPress = (tagId: string) => {
    setSelectedTag(selectedTag === tagId ? null : tagId);
  };

  const resetToDefault = () => {
    setShowSearchResults(false);
    setSearchResults([]);
    setSearchQuery('');
    setSelectedTag(null);
  };

  // Android geri tuşu için
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (showSearchResults) {
        resetToDefault();
        return true; // Event'i consume et
      }
      return false; // Default geri davranışı
    });

    return () => backHandler.remove();
  }, [showSearchResults]);

  const handleUserPress = (user: User) => {
    // Navigate to user profile
    console.log('Navigate to user profile:', user.name);
  };

  const handlePostPress = (post: Post) => {
    // Navigate to post detail
    console.log('Navigate to post detail:', post.title);
  };

  const handleUserFollow = (userId: string) => {
    console.log('Follow user:', userId);
  };

  const handlePostLike = (postId: string) => {
    console.log('Like post:', postId);
  };

  const handlePostSave = (postId: string) => {
    console.log('Save post:', postId);
  };

  const handlePostShare = (postId: string) => {
    console.log('Share post:', postId);
  };

  const renderSearchResult = ({ item }: { item: SearchResult }) => {
    if (item.type === 'user' && item.user) {
      return (
        <UserCard
          user={item.user}
          onPress={handleUserPress}
          onFollow={handleUserFollow}
          showFollowButton={true}
        />
      );
    } else if (item.type === 'post' && item.post) {
      return (
        <NoteCard
          post={item.post}
          onPress={handlePostPress}
          onLike={handlePostLike}
          onSave={handlePostSave}
          onShare={handlePostShare}
          showActions={true}
        />
      );
    }
    return null;
  };

  const renderTrendingTag = ({ item }: { item: TrendingTag }) => {
    const isSelected = selectedTag === item.id;
    
    const tagStyles = StyleSheet.create({
      tagContainer: {
        backgroundColor: isSelected ? item.color : colors.background,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: isSelected ? 0 : 1,
        borderColor: colors.border,
      },
      tagText: {
        color: isSelected ? colors.white : colors.text,
        fontSize: 14,
        fontWeight: '500',
      },
      tagCount: {
        color: isSelected ? colors.white : colors.textLight,
        fontSize: 12,
        marginTop: 2,
      },
    });

    return (
      <TouchableOpacity
        style={tagStyles.tagContainer}
        onPress={() => handleTagPress(item.id)}
      >
        <Text style={tagStyles.tagText}>{item.name}</Text>
        <Text style={tagStyles.tagCount}>{item.count} posts</Text>
      </TouchableOpacity>
    );
  };

  const renderPopularPost = ({ item }: { item: any }) => {
    const styles = StyleSheet.create({
      postContainer: {
        backgroundColor: colors.background,
        borderRadius: 12,
        marginHorizontal: 8,
        marginVertical: 4,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        width: 280,
      },
      image: {
        width: '100%',
        height: 120,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        backgroundColor: colors.gray[200],
      },
      content: {
        padding: 12,
      },
      courseTag: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: '500',
        marginBottom: 4,
      },
      title: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textDark,
        marginBottom: 4,
      },
      author: {
        fontSize: 12,
        color: colors.textLight,
        marginBottom: 8,
      },
      stats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      },
      statItem: {
        flexDirection: 'row',
        alignItems: 'center',
      },
      statText: {
        fontSize: 12,
        color: colors.textLight,
        marginLeft: 4,
      },
    });

    return (
      <TouchableOpacity style={styles.postContainer}>
        <View style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.courseTag}>{item.course}</Text>
          <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.author}>by {item.author}</Text>
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <Text style={styles.statText}>❤️ {item.likes}</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statText}>👁️ {item.views}</Text>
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
      marginBottom: 16,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: colors.border,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: colors.textDark,
    },
    clearButton: {
      padding: 8,
    },
    searchButton: {
      marginLeft: 8,
      padding: 8,
    },
    content: {
      flex: 1,
      padding: 16,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 12,
    },
    trendingContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    popularContainer: {
      marginTop: 8,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Keşfet</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Ders, konu veya kullanıcı ara..."
            placeholderTextColor={colors.textLight}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity 
              style={styles.clearButton} 
              onPress={resetToDefault}
            >
              <Text style={{ color: colors.textLight, fontSize: 16 }}>×</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={{ color: colors.primary, fontSize: 18 }}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {showSearchResults ? (
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Arama Sonuçları ({searchResults.length})
            </Text>
            <FlatList
              data={searchResults}
              renderItem={renderSearchResult}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 20 }}
            />
          </View>
        </View>
      ) : (
        <ScrollView
          style={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Trend Konular</Text>
            <View style={styles.trendingContainer}>
              {mockTrendingTags.map((tag) => {
                const isSelected = selectedTag === tag.id;
                return (
                  <TouchableOpacity
                    key={tag.id}
                    style={[
                      {
                        backgroundColor: isSelected ? tag.color : colors.background,
                        paddingHorizontal: 16,
                        paddingVertical: 8,
                        borderRadius: 20,
                        marginRight: 8,
                        marginBottom: 8,
                        borderWidth: isSelected ? 0 : 1,
                        borderColor: colors.border,
                      }
                    ]}
                    onPress={() => handleTagPress(tag.id)}
                  >
                    <Text style={[
                      {
                        color: isSelected ? colors.white : colors.text,
                        fontSize: 14,
                        fontWeight: '500',
                      }
                    ]}>
                      {tag.name}
                    </Text>
                    <Text style={[
                      {
                        color: isSelected ? colors.white : colors.textLight,
                        fontSize: 12,
                        marginTop: 2,
                      }
                    ]}>
                      {tag.count} posts
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Popüler İçerikler</Text>
            <View style={styles.popularContainer}>
              <FlatList
                data={mockPopularPosts}
                renderItem={renderPopularPost}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 16 }}
              />
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default ExploreScreen;
