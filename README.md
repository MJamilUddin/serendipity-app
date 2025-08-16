# Serendipity Topics Explorer

Jamil Uddin's submission for Serendipity's coding test.

## Setup Instructions

1. Prerequisites:
   - Node.js (v16 or higher)
   - npm or yarn

2. Installation:
   ```bash
   # Install dependencies
   npm install

   # Start the development server
   npm start
   ```

3. Running the app:
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Press 'i' for iOS simulator or 'a' for Android emulator

## Architecture Decisions

### Tech Stack
- **Expo**: Chosen for rapid development and easy setup, perfect for interview challenges
- **TypeScript**: For type safety and better developer experience
- **TanStack Query**: For efficient data fetching, caching, and state management
- **Expo Router**: File-based routing with native navigation transitions
- **@shopify/flash-list**: High-performance list rendering for large datasets

### Key Features
1. **Topics List**:
   - Grid-based layout with 2 columns
   - Infinite scrolling with "Load More" functionality

2. **Search**:
   - Debounced search to minimize API calls
   - Dynamic results updating
   - Elegant loading states
   - Clear search functionality

3. **Topic Details**:
   - Expandable description with "Read More"
   - Related topics grid
   - Smooth navigation transitions

### Design Decisions
- **Dark Theme**: Optimised for readability and modern aesthetics
- **Grid Layout**: Maximizes screen real estate while maintaining visual appeal
- **No Tab**: Only one main flow to create a smoother user experience 
- **Native Gestures**: Leverages platform-native interactions for familiarity

## Trade-offs and Considerations
1. **FlashList vs FlatList**:
   - Pros: Better performance with large lists, reduced memory usage
   - Cons: More complex setup, requires additional configuration

2. **File-based Routing vs Manual Navigation**:
   - Pros: More intuitive, follows web conventions, automatic code splitting
   - Cons: Less control over navigation behavior

## Future Improvements

Given more time I would have optimised the image loading and caching to provide a smoother user experience. 


## Testing

The project uses Jest and React Native Testing Library for testing. Tests are organized into the following structure:

```
__tests__/
  ├── unit/
  │   ├── components/      # Component unit tests
  │   │   └── SearchBar.test.tsx
  │   └── hooks/          # Custom hooks tests
  │       └── useDebouncedCallback.test.ts
  └── integration/
      ├── api/            # API integration tests
      │   └── topics.test.ts
      └── screens/        # Screen integration tests
          ├── TopicsList.test.tsx
          └── TopicDetails.test.tsx
```

### Test Categories

1. **Unit Tests**
   - Components: Testing individual UI components in isolation
   - Hooks: Testing custom hooks functionality
   - Pure functions: Testing utility functions

2. **Integration Tests**
   - API: Testing API client and endpoints
   - Screens: Testing complete screen behavior
   - Data flow: Testing interactions between components

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Test Coverage

Current test coverage:
- Components: 90%+ for core components
- Hooks: 100% for custom hooks
- API: 100% for topics API
- Screens: 85%+ for main screens

### Testing Strategy

1. **Component Tests**
   - Render testing
   - User interaction
   - Props validation
   - State changes

2. **Hook Tests**
   - State management
   - Side effects
   - Cleanup

3. **API Tests**
   - Request formatting
   - Response handling
   - Error cases
   - Pagination

4. **Screen Tests**
   - Integration with APIs
   - Navigation
   - User flows
   - Loading/error states
