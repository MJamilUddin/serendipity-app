import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import TopicsScreen from '../../../app/index';

// Mock the hooks
jest.mock('@tanstack/react-query');
const mockUseInfiniteQuery = useInfiniteQuery as jest.Mock;
const mockUseQuery = useQuery as jest.Mock;

// Mock data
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
  beforeEach(() => {
    jest.useFakeTimers();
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

  afterEach(() => {
    jest.useRealTimers();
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

    // Set up initial state with search results ready
    mockUseQuery.mockReturnValue({
      data: searchResults,
      isLoading: false,
    });

    const { getByPlaceholderText, getByText } = render(<TopicsScreen />);
    
    const searchInput = getByPlaceholderText('Search topics...');
    
    // Update search query
    await act(async () => {
      fireEvent.changeText(searchInput, 'test');
      jest.advanceTimersByTime(300);
    });

    // Verify search result is displayed
    expect(getByText('Search Result')).toBeTruthy();
  });

  it('loads more topics when Load More is pressed', async () => {
    const mockFetchNextPage = jest.fn();
    const firstPageTopics = Array.from({ length: 20 }, (_, i) => ({
      id: `${i + 1}`,
      name: `Topic ${i + 1}`,
      images: { medium: `https://example.com/image${i + 1}.jpg` },
    }));

    // Mock initial state
    mockUseInfiniteQuery.mockReturnValue({
      data: {
        pages: [
          { 
            items: firstPageTopics,
            total: 30,
            hasMore: true
          },
        ],
      },
      isLoading: false,
      isError: false,
      fetchNextPage: mockFetchNextPage,
      hasNextPage: true,
      isFetchingNextPage: false,
    });

    const { getByText, queryByText } = render(<TopicsScreen />);
    
    // Verify first page is rendered
    expect(getByText('Topic 1')).toBeTruthy();
    expect(getByText('Topic 20')).toBeTruthy();
    
    // Click Load More
    const loadMoreButton = getByText('Load More');
    await act(async () => {
      fireEvent.press(loadMoreButton);
    });

    expect(mockFetchNextPage).toHaveBeenCalled();
  });
}); 