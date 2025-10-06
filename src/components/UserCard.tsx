import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { User } from '../types';

interface UserCardProps {
  user: User;
  onPress?: (user: User) => void;
  onFollow?: (userId: string) => void;
  showFollowButton?: boolean;
  isFollowing?: boolean;
}

const UserCard: React.FC<UserCardProps> = ({
  user,
  onPress,
  onFollow,
  showFollowButton = true,
  isFollowing = false,
}) => {
  const { colors } = useTheme();

  const handleFollow = () => {
    if (onFollow) {
      onFollow(user.id);
    }
  };

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      borderRadius: 12,
      padding: 16,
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
      marginBottom: 12,
    },
    avatar: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: colors.gray[200],
      marginRight: 12,
    },
    userInfo: {
      flex: 1,
    },
    userName: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.textDark,
      marginBottom: 2,
    },
    userBio: {
      fontSize: 14,
      color: colors.text,
      lineHeight: 18,
    },
    stats: {
      flexDirection: 'row',
      marginBottom: 12,
    },
    statItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 16,
    },
    statNumber: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.textDark,
      marginRight: 4,
    },
    statLabel: {
      fontSize: 12,
      color: colors.textLight,
    },
    university: {
      fontSize: 12,
      color: colors.textLight,
      marginBottom: 12,
    },
    actions: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    followButton: {
      backgroundColor: isFollowing ? colors.gray[200] : colors.primary,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 8,
      marginRight: 8,
    },
    followButtonText: {
      color: isFollowing ? colors.textDark : colors.white,
      fontSize: 14,
      fontWeight: '600',
    },
    messageButton: {
      backgroundColor: colors.backgroundSecondary,
      borderRadius: 8,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderWidth: 1,
      borderColor: colors.border,
    },
    messageButtonText: {
      color: colors.textDark,
      fontSize: 14,
      fontWeight: '600',
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(user)}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user.name}</Text>
          {user.bio && (
            <Text style={styles.userBio} numberOfLines={2}>
              {user.bio}
            </Text>
          )}
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.posts}</Text>
          <Text style={styles.statLabel}>Paylaşım</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.followers}</Text>
          <Text style={styles.statLabel}>Takipçi</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{user.following}</Text>
          <Text style={styles.statLabel}>Takip</Text>
        </View>
      </View>

      {user.university && (
        <Text style={styles.university}>
          {user.university} • {user.class}
        </Text>
      )}

      {showFollowButton && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.followButton}
            onPress={handleFollow}
          >
            <Text style={styles.followButtonText}>
              {isFollowing ? 'Takip Ediliyor' : 'Takip Et'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.messageButton}>
            <Text style={styles.messageButtonText}>Mesaj</Text>
          </TouchableOpacity>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default UserCard;
