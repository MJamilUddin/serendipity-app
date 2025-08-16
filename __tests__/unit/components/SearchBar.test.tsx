import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { SearchBar } from '../../../components/SearchBar';

describe('SearchBar', () => {
  const mockOnSearch = jest.fn();
  const mockOnClear = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly', () => {
    const { getByPlaceholderText } = render(
      <SearchBar onSearch={mockOnSearch} onClear={mockOnClear} />
    );
    
    expect(getByPlaceholderText('Search topics...')).toBeTruthy();
  });

  it('calls onSearch when text is entered', () => {
    const { getByPlaceholderText } = render(
      <SearchBar onSearch={mockOnSearch} onClear={mockOnClear} />
    );
    
    const input = getByPlaceholderText('Search topics...');
    fireEvent.changeText(input, 'test');
    
    expect(mockOnSearch).toHaveBeenCalledWith('test');
  });

  it('calls onClear when text is cleared', () => {
    const { getByPlaceholderText } = render(
      <SearchBar onSearch={mockOnSearch} onClear={mockOnClear} />
    );
    
    const input = getByPlaceholderText('Search topics...');
    
    // First enter some text
    fireEvent.changeText(input, 'test');
    
    // Then clear it
    fireEvent.changeText(input, '');
    
    expect(mockOnClear).toHaveBeenCalled();
  });
}); 