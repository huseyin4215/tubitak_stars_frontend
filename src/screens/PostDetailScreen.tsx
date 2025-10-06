import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../utils/ThemeContext';
import { Post, Comment } from '../types';
import CommentsSection from '../components/CommentsSection';

interface PostDetailScreenProps {
  post: Post;
  onBack: () => void;
  onLike?: (postId: string) => void;
  onSave?: (postId: string) => void;
  onShare?: (postId: string) => void;
}

const PostDetailScreen: React.FC<PostDetailScreenProps> = ({
  post,
  onBack,
  onLike,
  onSave,
  onShare,
}) => {
  const { colors } = useTheme();
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);

  // Mock comments data
  const [comments] = useState<Comment[]>([
    {
      id: '1',
      content: 'Çok faydalı bir not, teşekkürler!',
      author: {
        id: '2',
        name: 'Ayşe Demir',
        email: 'ayse@example.com',
        avatar: 'https://via.placeholder.com/32',
        followers: 50,
        following: 30,
        posts: 15,
      },
      postId: post.id,
      createdAt: '2024-01-15T11:30:00Z',
      likes: 5,
      isLiked: false,
    },
    {
      id: '2',
      content: 'Bu konuyu daha detaylı anlatabilir misin?',
      author: {
        id: '3',
        name: 'Mehmet Kaya',
        email: 'mehmet@example.com',
        avatar: 'https://via.placeholder.com/32',
        followers: 25,
        following: 40,
        posts: 8,
      },
      postId: post.id,
      createdAt: '2024-01-15T12:00:00Z',
      likes: 2,
      isLiked: true,
    },
  ]);

  const handleLike = () => {
    if (onLike) {
      onLike(post.id);
    }
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(post.id);
    }
    setIsSaved(!isSaved);
  };

  const handleShare = () => {
    if (onShare) {
      onShare(post.id);
    }
    Alert.alert('Paylaş', 'Paylaşım özelliği yakında eklenecek');
  };

  const handleAddComment = async (content: string) => {
    // Simulate adding comment
    console.log('Adding comment:', content);
    Alert.alert('Başarılı', 'Yorumunuz eklendi!');
  };

  const handleLikeComment = (commentId: string) => {
    console.log('Like comment:', commentId);
  };

  const handleReplyComment = (commentId: string) => {
    console.log('Reply to comment:', commentId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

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
      fontSize: 18,
      fontWeight: '600',
      color: colors.textDark,
      flex: 1,
    },
    content: {
      flex: 1,
    },
    postContainer: {
      backgroundColor: colors.background,
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    authorInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
    },
    avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.gray[200],
      marginRight: 12,
    },
    authorDetails: {
      flex: 1,
    },
    authorName: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 2,
    },
    postDate: {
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
      alignSelf: 'flex-start',
    },
    title: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.textDark,
      marginTop: 12,
      marginBottom: 8,
    },
    contentText: {
      fontSize: 16,
      color: colors.text,
      lineHeight: 24,
      marginBottom: 16,
    },
    image: {
      width: '100%',
      height: 200,
      borderRadius: 8,
      backgroundColor: colors.gray[200],
      marginBottom: 16,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 24,
    },
    actionText: {
      fontSize: 14,
      color: colors.textLight,
      marginLeft: 6,
    },
    likeButton: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    likeText: {
      fontSize: 14,
      color: isLiked ? colors.primary : colors.textLight,
      marginLeft: 6,
      fontWeight: isLiked ? '600' : '400',
    },
    commentsButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.backgroundSecondary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      marginTop: 16,
    },
    commentsButtonText: {
      fontSize: 14,
      color: colors.textDark,
      marginLeft: 6,
      fontWeight: '500',
    },
  });

  if (showComments) {
    return (
      <CommentsSection
        comments={comments}
        onAddComment={handleAddComment}
        onLikeComment={handleLikeComment}
        onReplyComment={handleReplyComment}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Text style={styles.backText}>← Geri</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Not Detayı</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.postContainer}>
          <View style={styles.authorInfo}>
            <Image source={{ uri: post.author.avatar }} style={styles.avatar} />
            <View style={styles.authorDetails}>
              <Text style={styles.authorName}>{post.author.name}</Text>
              <Text style={styles.postDate}>{formatDate(post.createdAt)}</Text>
            </View>
            <Text style={styles.courseTag}>{post.course}</Text>
          </View>

          <Text style={styles.title}>{post.title}</Text>
          
          <Text style={styles.contentText}>{post.content}</Text>
          
          {post.images && post.images.length > 0 && (
            <Image source={{ uri: post.images[0] }} style={styles.image} />
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.likeButton} onPress={handleLike}>
              <Text style={{ color: isLiked ? colors.primary : colors.textLight }}>
                {isLiked ? '❤️' : '🤍'}
              </Text>
              <Text style={styles.likeText}>{likes}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={() => setShowComments(true)}>
              <Text style={{ color: colors.textLight }}>💬</Text>
              <Text style={styles.actionText}>{post.comments}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
              <Text style={{ color: isSaved ? colors.primary : colors.textLight }}>
                {isSaved ? '🔖' : '📌'}
              </Text>
              <Text style={styles.actionText}>
                {isSaved ? 'Kaydedildi' : 'Kaydet'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
              <Text style={{ color: colors.textLight }}>📤</Text>
              <Text style={styles.actionText}>Paylaş</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.commentsButton} onPress={() => setShowComments(true)}>
            <Text style={{ color: colors.textLight }}>💬</Text>
            <Text style={styles.commentsButtonText}>
              {comments.length} yorumu görüntüle
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default PostDetailScreen;