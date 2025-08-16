import { View, TextInput, Pressable, StyleSheet, Platform } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { BlurView } from 'expo-blur';

interface SearchBarProps {
  onSearch: (query: string) => void;
  onClear: () => void;
}

export function SearchBar({ onSearch, onClear }: SearchBarProps) {
  const [searchText, setSearchText] = useState('');

  const handleTextChange = (text: string) => {
    setSearchText(text);
    if (text.length === 0) {
      onClear();
    } else {
      onSearch(text);
    }
  };

  const SearchContainer = Platform.OS === 'ios' ? BlurView : View;

  return (
    <SearchContainer
      intensity={20}
      tint="dark"
      style={styles.container}
    >
      <FontAwesome name="search" size={16} color="#fff" style={styles.searchIcon} />
      <TextInput
        style={styles.input}
        value={searchText}
        onChangeText={handleTextChange}
        placeholder="Search topics..."
        placeholderTextColor="#999"
        selectionColor="#fff"
      />
      {searchText.length > 0 && (
        <Pressable onPress={() => handleTextChange('')} style={styles.clearButton}>
          <FontAwesome name="times-circle" size={16} color="#fff" />
        </Pressable>
      )}
    </SearchContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    paddingHorizontal: 12,
    height: 40,
    overflow: 'hidden',
  },
  searchIcon: {
    marginRight: 8,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    height: 40,
    fontSize: 16,
    color: '#fff',
  },
  clearButton: {
    padding: 8,
    opacity: 0.7,
  },
});


