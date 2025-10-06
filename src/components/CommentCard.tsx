import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { Comment } from '../types';

interface CommentCardProps {
  comment: Comment;
  onLike?: (commentId: string) => void;
  onReply?: (commentId: string) => void;
}

const CommentCard: React.FC<CommentCardProps> = ({ comment, onLike, onReply }) => {
  const { colors } = useTheme();
  const [isLiked, setIsLiked] = useState(comment.isLiked);
  const [likes, setLikes] = useState(comment.likes);

  const handleLike = () => {
    if (onLike) {
      onLike(comment.id);
    }
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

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
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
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
    },
    timeAgo: {
      fontSize: 12,
      color: colors.textLight,
      marginTop: 2,
    },
    content: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 20,
      marginBottom: 12,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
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
      color: isLiked ? colors.primary : colors.textLight,
      marginLeft: 4,
      fontWeight: isLiked ? '600' : '400',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={{ uri: comment.author.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{comment.author.name}</Text>
          <Text style={styles.timeAgo}>{formatDate(comment.createdAt)}</Text>
        </View>
      </View>
      
      <Text style={styles.content}>{comment.content}</Text>
      
      <View style={styles.actions}>
        <TouchableOpacity style={styles.likeButton} onPress={handleLike}>
          <Text style={{ color: isLiked ? colors.primary : colors.textLight }}>
            {isLiked ? '❤️' : '🤍'}
          </Text>
          <Text style={styles.likeText}>{likes}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => onReply?.(comment.id)}
        >
          <Text style={{ color: colors.textLight }}>💬</Text>
          <Text style={styles.actionText}>Yanıtla</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CommentCard;
