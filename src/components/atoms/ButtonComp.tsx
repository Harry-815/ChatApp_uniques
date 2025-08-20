import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import React from 'react';

interface ButtonProps {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
}

const ButtonComp: React.FC<ButtonProps> = ({ title, onPress, style }) => {
  return (
    <View>
      <TouchableOpacity
        style={[styles.button_container, style]}
        activeOpacity={0.7}
        onPress={onPress}
      >
        <Text style={styles.button_text}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ButtonComp;

const styles = StyleSheet.create({
  button_container: {
    backgroundColor: '#ffffff', // valid white color
    width: '100%',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  button_text: {
    color: '#cc0c19',
    fontSize: 14,
    fontWeight: '600',
  },
});
