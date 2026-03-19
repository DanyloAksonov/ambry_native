import React from 'react';
import {StyleSheet, Text, TouchableOpacity, TouchableOpacityProps} from 'react-native';

type LinkVariant = 'default' | 'muted' | 'danger';

interface LinkProps extends Omit<TouchableOpacityProps, 'style'> {
  children: string;
  variant?: LinkVariant;
  underline?: boolean;
}

export function Link({
  children,
  variant = 'default',
  underline = true,
  disabled,
  ...rest
}: LinkProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      disabled={disabled}
      {...rest}>
      <Text
        style={[
          styles.base,
          styles[variant],
          underline && styles.underline,
          disabled && styles.disabled,
        ]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {fontSize: 14, fontWeight: '500'},
  default: {color: '#007AFF'},
  muted: {color: '#6b7280'},
  danger: {color: '#ef4444'},
  underline: {textDecorationLine: 'underline'},
  disabled: {opacity: 0.4},
});
