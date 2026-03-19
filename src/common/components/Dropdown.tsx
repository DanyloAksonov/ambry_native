import React, {useState} from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export interface DropdownOption<T = string> {
  label: string;
  value: T;
}

interface DropdownProps<T = string> {
  options: DropdownOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function Dropdown<T = string>({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false);

  const selected = options.find(o => o.value === value);

  function handleSelect(option: DropdownOption<T>) {
    onChange(option.value);
    setOpen(false);
  }

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, disabled && styles.disabled]}
        onPress={() => setOpen(true)}
        disabled={disabled}
        activeOpacity={0.8}>
        <Text style={[styles.triggerText, !selected && styles.placeholder]}>
          {selected ? selected.label : placeholder}
        </Text>
        <Text style={styles.chevron}>▾</Text>
      </TouchableOpacity>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <FlatList
              data={options}
              keyExtractor={item => String(item.value)}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === value && styles.selectedOption,
                  ]}
                  onPress={() => handleSelect(item)}>
                  <Text
                    style={[
                      styles.optionText,
                      item.value === value && styles.selectedOptionText,
                    ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: '#fff',
  },
  disabled: {opacity: 0.5},
  triggerText: {fontSize: 15, color: '#111827'},
  placeholder: {color: '#9ca3af'},
  chevron: {color: '#6b7280', fontSize: 16},
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '50%',
    paddingVertical: 8,
  },
  option: {paddingHorizontal: 20, paddingVertical: 14},
  selectedOption: {backgroundColor: '#eff6ff'},
  optionText: {fontSize: 15, color: '#111827'},
  selectedOptionText: {color: '#007AFF', fontWeight: '600'},
});
