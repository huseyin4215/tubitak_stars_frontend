import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { Post } from '../types';

interface NoteCardProps {
  post: Post;
  onPress?: (post: Post) => void;
  onLike?: (postId: string) => void;
  onSave?: (postId: string) => void;
  onShare?: (postId: string) => void;
  showActions?: boolean;
}

const NoteCard: React.FC<NoteCardProps> = ({
  post,
  onPress,
  onLike,
  onSave,
  onShare,
  showActions = true,
}) => {
  const { colors } = useTheme();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Az önce';
    if (diffInHours < 24) return `${diffInHours} saat önce`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)} gün önce`;
    return date.toLocaleDateString('tr-TR');
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 12,
      marginBottom: 12,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      paddingBottom: 12,
    },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: colors.gray[200],
      marginRight: 12,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 2,
    },
    timeAgo: {
      fontSize: 12,
      color: colors.textLight,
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
    content: {
      paddingHorizontal: 16,
      paddingBottom: 12,
    },
    title: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 8,
    },
    description: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      backgroundColor: colors.gray[200],
      marginTop: 8,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 20,
    },
    actionText: {
      fontSize: 12,
      color: colors.textLight,
      marginLeft: 4,
    },
    likeButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    likeText: {
      fontSize: 12,
      color: post.isLiked ? colors.primary : colors.textLight,
      marginLeft: 4,
      fontWeight: post.isLiked ? '600' : '400',
    },
    saveButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    saveText: {
      fontSize: 12,
      color: post.isSaved ? colors.primary : colors.textLight,
      marginLeft: 4,
      fontWeight: post.isSaved ? '600' : '400',
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(post)}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{post.author.name}</Text>
          <Text style={styles.timeAgo}>{formatDate(post.createdAt)}</Text>
        </View>
        <Text style={styles.courseTag}>{post.course}</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>
        <Text style={styles.description} numberOfLines={3}>
          {post.content}
        </Text>
        {post.images && post.images.length > 0 && (
          <Image source={{ uri: post.images[0] }} style={styles.image} />
        )}
      </View>

      {showActions && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.likeButton}
            onPress={() => onLike?.(post.id)}
          >
            <Text style={{ color: post.isLiked ? colors.primary : colors.textLight }}>
              {post.isLiked ? '❤️' : '🤍'}
            </Text>
            <Text style={styles.likeText}>{post.likes}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onShare?.(post.id)}
          >
            <Text style={{ color: colors.textLight }}>💬</Text>
            <Text style={styles.actionText}>{post.comments}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => onSave?.(post.id)}
          >
            <Text style={{ color: post.isSaved ? colors.primary : colors.textLight }}>
              {post.isSaved ? '🔖' : '📌'}
            </Text>
            <Text style={styles.saveText}>
              {post.isSaved ? 'Kaydedildi' : 'Kaydet'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onShare?.(post.id)}
          >
            <Text style={{ color: colors.textLight }}>📤</Text>
            <Text style={styles.actionText}>Paylaş</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default NoteCard;
