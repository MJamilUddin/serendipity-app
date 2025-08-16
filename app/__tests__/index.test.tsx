import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import TopicsScreen from '../index';

jest.mock('@tanstack/react-query');
const mockUseInfiniteQuery = useInfiniteQuery as jest.Mock;
const mockUseQuery = useQuery as jest.Mock;

const mockTopics = [
  {
    id: '1',
    name: 'Topic 1',
    images: { medium: 'https://example.com/image1.jpg' },
  },
  {
    id: '2',
    name: 'Topic 2',
    images: { medium: 'https://example.com/image2.jpg' },
  },
];

describe('TopicsScreen', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseInfiniteQuery.mockReturnValue({
      data: {
        pages: [{ items: mockTopics, hasMore: false }],
      },
      isLoading: false,
      isError: false,
      fetchNextPage: jest.fn(),
      hasNextPage: false,
      isFetchingNextPage: false,
    });

    mockUseQuery.mockReturnValue({
      data: [],
      isLoading: false,
    });
  });

  it('renders the topics list', () => {
    const { getByText } = render(<TopicsScreen />);
    
    expect(getByText('All Topics')).toBeTruthy();
    expect(getByText('Topic 1')).toBeTruthy();
    expect(getByText('Topic 2')).toBeTruthy();
  });

  it('shows loading state', () => {
    mockUseInfiniteQuery.mockReturnValue({
      isLoading: true,
    });

    const { getByTestId } = render(<TopicsScreen />);
    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('shows error state', () => {
    mockUseInfiniteQuery.mockReturnValue({
      isError: true,
      error: new Error('Test error'),
    });

    const { getByText } = render(<TopicsScreen />);
    expect(getByText('Error loading topics')).toBeTruthy();
  });

  it('shows empty state', () => {
    mockUseInfiniteQuery.mockReturnValue({
      data: { pages: [{ items: [], hasMore: false }] },
      isLoading: false,
      isError: false,
    });

    const { getByText } = render(<TopicsScreen />);
    expect(getByText('No topics available')).toBeTruthy();
  });

  it('handles search', async () => {
    const searchResults = [
      {
        id: '3',
        name: 'Search Result',
        images: { medium: 'https://example.com/image3.jpg' },
      },
    ];

    mockUseQuery.mockReturnValue({
      data: null,
      isLoading: false,
    });

    const { getByPlaceholderText, getByText, rerender } = render(<TopicsScreen />);
    
    const searchInput = getByPlaceholderText('Search topics...');
    
    await act(async () => {
      fireEvent.changeText(searchInput, 'test');
      jest.advanceTimersByTime(300);
    });

    mockUseQuery.mockReturnValue({
      data: searchResults,
      isLoading: false,
    });

    rerender(<TopicsScreen />);

    expect(getByText('Search Result')).toBeTruthy();
  });

  it('loads more topics when Load More is pressed', async () => {
    const mockFetchNextPage = jest.fn();
    mockUseInfiniteQuery.mockReturnValue({
      data: { pages: [{ items: mockTopics, hasMore: true }] },
      isLoading: false,
      isError: false,
      fetchNextPage: mockFetchNextPage,
      hasNextPage: true,
      isFetchingNextPage: false,
    });

    const { getByText } = render(<TopicsScreen />);
    
    const loadMoreButton = getByText('Load More');
    await act(async () => {
      fireEvent.press(loadMoreButton);
    });

    expect(mockFetchNextPage).toHaveBeenCalled();
  });
}); 