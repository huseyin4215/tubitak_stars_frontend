import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { SearchResult, User, Post } from '../types';
import UserCard from './UserCard';
import NoteCard from './NoteCard';

interface SearchResultsListProps {
  results: SearchResult[];
  onUserPress?: (user: User) => void;
  onPostPress?: (post: Post) => void;
  onUserFollow?: (userId: string) => void;
  onPostLike?: (postId: string) => void;
  onPostSave?: (postId: string) => void;
  onPostShare?: (postId: string) => void;
}

const SearchResultsList: React.FC<SearchResultsListProps> = ({
  results,
  onUserPress,
  onPostPress,
  onUserFollow,
  onPostLike,
  onPostSave,
  onPostShare,
}) => {
  const { colors } = useTheme();

  const renderResult = ({ item }: { item: SearchResult }) => {
    if (item.type === 'user' && item.user) {
      return (
        <UserCard
          user={item.user}
          onPress={onUserPress}
          onFollow={onUserFollow}
          showFollowButton={true}
        />
      );
    } else if (item.type === 'post' && item.post) {
      return (
        <NoteCard
          post={item.post}
          onPress={onPostPress}
          onLike={onPostLike}
          onSave={onPostSave}
          onShare={onPostShare}
          showActions={true}
        />
      );
    }
    return null;
  };

  const styles = StyleSheet.create({
    container: {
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
    },
  });

  if (results.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>
          Arama sonucu bulunamadı
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={results}
      renderItem={renderResult}
      keyExtractor={(item) => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 20 }}
    />
  );
};

export default SearchResultsList;
