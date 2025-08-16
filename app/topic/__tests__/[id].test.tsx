import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { useQuery } from '@tanstack/react-query';
import TopicDetailScreen from '../[id]';
import type { TopicDetail } from '../../src/api/types';

jest.mock('@tanstack/react-query');
const mockUseQuery = useQuery as jest.Mock;

const mockPush = jest.fn();
const mockBack = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    back: mockBack,
  }),
  useLocalSearchParams: () => ({
    id: '1',
  }),
}));

const mockTopicDetail: TopicDetail = {
  id: '1',
  name: 'Test Topic',
  description: 'This is a long description that should be truncated. '.repeat(10),
  images: {
    medium: 'https://example.com/image.jpg',
    thumbnail: 'https://example.com/thumbnail.jpg',
  },
  type: 'topic',
  co_curator: 'Test Curator',
  dimensions: [
    {
      topics: [
        {
          id: '2',
          name: 'Related Topic 1',
          type: 'topic',
          images: {
            medium: 'https://example.com/related1.jpg',
            thumbnail: 'https://example.com/related1-thumb.jpg',
          },
        },
        {
          id: '3',
          name: 'Related Topic 2',
          type: 'topic',
          images: {
            medium: 'https://example.com/related2.jpg',
            thumbnail: 'https://example.com/related2-thumb.jpg',
          },
        },
      ],
    },
  ],
};

describe('TopicDetailScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseQuery.mockReturnValue({
      data: mockTopicDetail,
      isLoading: false,
      isError: false,
    });
  });

  it('renders loading state', () => {
    mockUseQuery.mockReturnValue({
      isLoading: true,
    });

    const { getByTestId } = render(<TopicDetailScreen />);
    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('renders error state', () => {
    mockUseQuery.mockReturnValue({
      isError: true,
      error: new Error('Failed to load topic'),
    });

    const { getByText } = render(<TopicDetailScreen />);
    expect(getByText('Error loading topic details')).toBeTruthy();
  });

  it('renders topic details correctly', () => {
    const { getByText } = render(<TopicDetailScreen />);

    expect(getByText('Test Topic')).toBeTruthy();
    expect(getByText('Curation: Test Curator')).toBeTruthy();
    expect(getByText('Related Topic 1')).toBeTruthy();
    expect(getByText('Related Topic 2')).toBeTruthy();
  });

  it('truncates description and shows Read more button', () => {
    const { getByText } = render(<TopicDetailScreen />);

    const readMoreButton = getByText('Read more');
    expect(readMoreButton).toBeTruthy();
  });

  it('expands and collapses description on Read more/less click', () => {
    const { getByText } = render(<TopicDetailScreen />);

    const readMoreButton = getByText('Read more');
    
    act(() => {
      fireEvent.press(readMoreButton);
    });
    
    expect(getByText('Read less')).toBeTruthy();
    
    act(() => {
      fireEvent.press(getByText('Read less'));
    });
    
    expect(getByText('Read more')).toBeTruthy();
  });

  it('navigates to related topic when clicked', () => {
    const { getByText } = render(<TopicDetailScreen />);
    
    act(() => {
      fireEvent.press(getByText('Related Topic 1'));
    });

    expect(mockPush).toHaveBeenCalledWith('/topic/2');
  });

  it('navigates back when back button is pressed', () => {
    const { getByTestId } = render(<TopicDetailScreen />);
    
    act(() => {
      fireEvent.press(getByTestId('back-button'));
    });

    expect(mockBack).toHaveBeenCalled();
  });
}); 