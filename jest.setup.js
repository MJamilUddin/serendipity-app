import '@testing-library/jest-native';
import { expect } from '@jest/globals';

global.expect = expect;

// Mock Expo Router
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({
    id: 'mock-id',
  }),
}));

// Mock expo-blur
jest.mock('expo-blur', () => ({
  BlurView: 'BlurView',
}));

// Mock TanStack Query
jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(),
  useInfiniteQuery: jest.fn(),
  QueryClient: jest.fn(),
  QueryClientProvider: ({ children }) => children,
}));

// Mock FlashList
jest.mock('@shopify/flash-list', () => ({
  FlashList: require('react-native').FlatList,
}));

// Mock FontAwesome icons
jest.mock('@expo/vector-icons', () => ({
  FontAwesome: 'FontAwesome',
})); 