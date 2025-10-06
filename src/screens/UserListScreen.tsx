import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { User } from '../types';
import UserListItem from '../components/UserListItem';

interface UserListScreenProps {
  type: 'followers' | 'following';
  userId: string;
  onBack: () => void;
  onUserPress?: (user: User) => void;
}

// Mock data - normally this would come from API
const generateMockUsers = (count: number): User[] => {
  const names = [
    'Ahmet Yılmaz', 'Zeynep Kaya', 'Mehmet Demir', 'Ayşe Şahin', 'Mustafa Çelik',
    'Fatma Öztürk', 'Ali Aydın', 'Elif Yıldız', 'Hasan Arslan', 'Merve Doğan',
    'Emre Koç', 'Selin Kara', 'Burak Şen', 'Deniz Aksoy', 'Can Özkan',
  ];
  
  const universities = [
    'İstanbul Teknik Üniversitesi', 'Boğaziçi Üniversitesi', 'ODTÜ',
    'Hacettepe Üniversitesi', 'İstanbul Üniversitesi', 'Ankara Üniversitesi',
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: `user-${i + 1}`,
    name: names[i % names.length] + (i > 14 ? ` ${Math.floor(i / 15)}` : ''),
    email: `user${i + 1}@example.com`,
    avatar: `https://via.placeholder.com/50?text=${i + 1}`,
    bio: `${universities[i % universities.length]} öğrencisi`,
    university: universities[i % universities.length],
    class: `${(i % 4) + 1}. Sınıf`,
    year: 2024 + (i % 4),
    followers: Math.floor(Math.random() * 500) + 10,
    following: Math.floor(Math.random() * 300) + 5,
    posts: Math.floor(Math.random() * 50) + 1,
  }));
};

const UserListScreen: React.FC<UserListScreenProps> = ({
  type,
  userId,
  onBack,
  onUserPress,
}) => {
  const { colors } = useTheme();
  const [users, setUsers] = useState<User[]>(generateMockUsers(50));
  const [filteredUsers, setFilteredUsers] = useState<User[]>(users);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user =>
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.university?.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  };

  const handleFollow = (userId: string, isFollowing: boolean) => {
    console.log(`User ${userId} ${isFollowing ? 'followed' : 'unfollowed'}`);
  };

  const renderUser = ({ item }: { item: User }) => (
    <UserListItem
      user={item}
      onPress={onUserPress}
      onFollow={handleFollow}
      isFollowing={Math.random() > 0.5}
      showFollowButton={true}
    />
  );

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
    },
    headerTop: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 16,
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
    countText: {
      fontSize: 14,
      color: colors.textLight,
      marginTop: 8,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
      paddingTop: 60,
    },
    emptyText: {
      fontSize: 16,
      color: colors.textLight,
      textAlign: 'center',
      marginTop: 16,
    },
  });

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backText}>← Geri</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {type === 'followers' ? 'Takipçiler' : 'Takip Edilenler'}
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Kullanıcı ara..."
            placeholderTextColor={colors.textLight}
            value={searchQuery}
            onChangeText={handleSearch}
          />
          <Text style={{ color: colors.textLight, fontSize: 18 }}>🔍</Text>
        </View>

        <Text style={styles.countText}>
          {filteredUsers.length} kullanıcı
        </Text>
      </View>

      <FlatList
        data={filteredUsers}
        renderItem={renderUser}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {searchQuery
                ? 'Arama sonucu bulunamadı'
                : type === 'followers'
                ? 'Henüz takipçi yok'
                : 'Henüz kimseyi takip etmiyor'
              }
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default UserListScreen;
