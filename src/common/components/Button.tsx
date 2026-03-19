import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.base,
        styles[variant],
        styles[size],
        (disabled || loading) && styles.disabled,
      ]}
      disabled={disabled || loading}
      activeOpacity={0.8}
      {...rest}>
      {loading ? (
        <ActivityIndicator
          color={variant === 'outline' ? '#007AFF' : '#fff'}
          size="small"
        />
      ) : (
        <Text style={[styles.label, styles[`${variant}Label`], styles[`${size}Label`]]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  // variants
  primary: {backgroundColor: '#007AFF'},
  secondary: {backgroundColor: '#5856D6'},
  outline: {backgroundColor: 'transparent', borderWidth: 1.5, borderColor: '#007AFF'},
  // sizes
  sm: {paddingHorizontal: 16, paddingVertical: 8},
  md: {paddingHorizontal: 24, paddingVertical: 12},
  lg: {paddingHorizontal: 32, paddingVertical: 16},
  // disabled
  disabled: {opacity: 0.5},
  // labels
  label: {fontWeight: '600'},
  primaryLabel: {color: '#fff'},
  secondaryLabel: {color: '#fff'},
  outlineLabel: {color: '#007AFF'},
  smLabel: {fontSize: 13},
  mdLabel: {fontSize: 15},
  lgLabel: {fontSize: 17},
});
