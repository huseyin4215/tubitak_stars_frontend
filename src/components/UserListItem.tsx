import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useTheme } from '../utils/ThemeContext';
import { User } from '../types';

interface UserListItemProps {
  user: User;
  onPress?: (user: User) => void;
  onFollow?: (userId: string, isFollowing: boolean) => void;
  isFollowing?: boolean;
  showFollowButton?: boolean;
}

const UserListItem: React.FC<UserListItemProps> = ({
  user,
  onPress,
  onFollow,
  isFollowing = false,
  showFollowButton = true,
}) => {
  const { colors } = useTheme();
  const [following, setFollowing] = useState(isFollowing);

  const handleFollow = () => {
    const newFollowingState = !following;
    setFollowing(newFollowingState);
    if (onFollow) {
      onFollow(user.id, newFollowingState);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.background,
      padding: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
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
      fontSize: 13,
      color: colors.text,
      marginBottom: 4,
    },
    userStats: {
      fontSize: 12,
      color: colors.textLight,
    },
    followButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 8,
      backgroundColor: following ? colors.gray[200] : colors.primary,
      borderWidth: following ? 1 : 0,
      borderColor: colors.border,
    },
    followButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: following ? colors.textDark : colors.white,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress?.(user)}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <Image source={{ uri: user.avatar }} style={styles.avatar} />
      
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{user.name}</Text>
        {user.bio && (
          <Text style={styles.userBio} numberOfLines={1}>
            {user.bio}
          </Text>
        )}
        <Text style={styles.userStats}>
          {user.followers} takipçi • {user.posts} paylaşım
        </Text>
      </View>

      {showFollowButton && (
        <TouchableOpacity
          style={styles.followButton}
          onPress={handleFollow}
        >
          <Text style={styles.followButtonText}>
            {following ? 'Takiptesin' : 'Takip Et'}
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

export default UserListItem;
