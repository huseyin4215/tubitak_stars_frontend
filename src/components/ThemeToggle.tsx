import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../utils/ThemeContext';

interface ThemeToggleProps {
  style?: any;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ style }) => {
  const { isDark, toggleTheme, colors } = useTheme();

  const styles = StyleSheet.create({
    toggleButton: {
      backgroundColor: colors.background,
      borderRadius: 20,
      paddingHorizontal: 12,
      paddingVertical: 8,
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    toggleText: {
      marginLeft: 6,
      fontSize: 14,
      fontWeight: '500',
      color: colors.textDark,
    },
  });

  return (
    <TouchableOpacity style={[styles.toggleButton, style]} onPress={toggleTheme}>
      <Text style={{ fontSize: 16 }}>
        {isDark ? '☀️' : '🌙'}
      </Text>
      <Text style={styles.toggleText}>
        {isDark ? 'Açık' : 'Koyu'}
      </Text>
    </TouchableOpacity>
  );
};

export default ThemeToggle;
