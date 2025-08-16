import { View, Text, Pressable, ActivityIndicator, Image, StyleSheet, useWindowDimensions, SafeAreaView } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { topicsApi } from './src/api/topics';
import { useState } from 'react';
import { SearchBar } from '../components/SearchBar';
import { useDebouncedCallback } from '../hooks/useDebouncedCallback';
import { BlurView } from 'expo-blur';
import type { Topic } from './src/api/types';

interface TopicsResponse {
  items: Topic[];
  total: number;
  hasMore: boolean;
}

export default function TopicsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { width } = useWindowDimensions();
  const ITEMS_PER_PAGE = 20;

  const GRID_MARGIN = 16;
  const GRID_GAP = 8;
  const ITEMS_PER_ROW = 2;
  const itemWidth = (width - (GRID_MARGIN * 2) - (GRID_GAP * (ITEMS_PER_ROW - 1))) / ITEMS_PER_ROW;
  const itemHeight = itemWidth;

  const debouncedSearch = useDebouncedCallback((query: string) => {
    setSearchQuery(query);
  }, 300);

  const { data: searchResults, isLoading: isSearching } = useQuery<Topic[]>({
    queryKey: ['topics', 'search', searchQuery],
    queryFn: () => topicsApi.searchTopics(searchQuery),
    enabled: searchQuery.length > 0,
  });

  const { 
    data, 
    isLoading, 
    isError, 
    error, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = useInfiniteQuery({
    queryKey: ['topics'],
    initialPageParam: 0,
    queryFn: async ({ pageParam }: { pageParam: number }) => 
      topicsApi.getTopics(pageParam * ITEMS_PER_PAGE, ITEMS_PER_PAGE),
    getNextPageParam: (lastPage: TopicsResponse) => 
      lastPage.hasMore ? lastPage.items.length / ITEMS_PER_PAGE : undefined,
    enabled: searchQuery.length === 0,
  });

  const allTopics = data?.pages.flatMap((page: TopicsResponse) => page.items) ?? [];
  const displayedTopics = searchQuery ? (searchResults ?? []) : allTopics;

  const handleSearch = (query: string) => {
    debouncedSearch(query);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const LoadMoreButton = () => {
    if (searchQuery || !hasNextPage) return null;

    return (
      <Pressable 
        onPress={() => fetchNextPage()}
        style={({ pressed }) => [
          styles.loadMoreButton,
          pressed && styles.loadMoreButtonPressed
        ]}
      >
        {isFetchingNextPage ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={styles.loadMoreText}>Load More</Text>
        )}
      </Pressable>
    );
  };

  const renderTopicItem = ({ item, index }: { item: Topic; index: number }) => (
    <Pressable
      onPress={() => router.push(`/topic/${item.id}`)}
      style={[
        styles.topicCard,
        {
          width: itemWidth,
          height: itemHeight,
          marginLeft: index % 2 === 0 ? 0 : GRID_GAP,
        }
      ]}
    >
      <Image
        source={{ uri: item.images?.medium }}
        style={styles.topicImage}
        resizeMode="cover"
      />
      <BlurView intensity={50} tint="dark" style={styles.titleContainer}>
        <Text style={styles.topicTitle} numberOfLines={2}>
          {item.name}
        </Text>
      </BlurView>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>All Topics</Text>
        </View>
        
        <SearchBar onSearch={handleSearch} onClear={handleClearSearch} />
        
        {(isLoading || isSearching) ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator testID="loading-indicator" size="large" color="#007AFF" />
          </View>
        ) : isError ? (
          <View style={styles.centerContainer}>
            <Text style={styles.errorText}>Error loading topics</Text>
            <Text style={styles.errorDetail}>{error?.message}</Text>
          </View>
        ) : (
          <FlashList
            data={displayedTopics}
            renderItem={renderTopicItem}
            numColumns={2}
            contentContainerStyle={styles.gridContainer}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                {searchQuery ? 'No matching topics found' : 'No topics available'}
              </Text>
            }
            ListFooterComponent={LoadMoreButton}
            ListFooterComponentStyle={styles.footer}
            onEndReached={() => hasNextPage && fetchNextPage()}
            onEndReachedThreshold={0.5}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    paddingTop: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topicCard: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },
  topicImage: {
    width: '100%',
    height: '100%',
  },
  titleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  topicTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#ff3b30',
    textAlign: 'center',
  },
  errorDetail: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginTop: 24,
  },
  loadMoreButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginVertical: 16,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  loadMoreButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  loadMoreText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    paddingBottom: 20,
  },
  gridContainer: {
    padding: 16,
    paddingTop: 8,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
}); 