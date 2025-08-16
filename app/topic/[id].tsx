import { View, Text, ScrollView, Pressable, Image, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { topicsApi } from '../src/api/topics';
import { BlurView } from 'expo-blur';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import type { TopicDetail, RelatedTopic } from '../src/api/types';

export default function TopicDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);

  const { data, isLoading, isError } = useQuery<TopicDetail>({
    queryKey: ['topic', id],
    queryFn: () => topicsApi.getTopicDetails(id as string)
  });

  const toggleDescription = () => {
    setIsExpanded(!isExpanded);
  };

  const renderRelatedTopic = (topic: RelatedTopic, index: number) => (
          <Pressable 
      key={topic.id}
      style={styles.issueCard}
      onPress={() => router.push(`/topic/${topic.id}`)}
    >
      <Image
        source={{ uri: topic.images?.medium }}
        style={styles.issueImage}
        resizeMode="cover"
      />
      <BlurView intensity={80} tint="dark" style={styles.issueOverlay}>
        <Text style={styles.issueTitle} numberOfLines={2}>
          {topic.name}
        </Text>
      </BlurView>
          </Pressable>
    );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} bounces={false}>
        <View style={styles.headerContainer}>
          <Image
            source={{ uri: data?.images?.medium }}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View style={styles.headerGradient} />
        </View>

        <View style={styles.contentWrapper}>
          <View style={styles.content}>
            {data?.co_curator && (
              <Text style={styles.curator}>
                Curation: {data.co_curator}
              </Text>
            )}

            <Text style={styles.title}>{data?.name}</Text>

            <View>
              <Text style={styles.description} numberOfLines={isExpanded ? undefined : 3}>
                {data?.description}
              </Text>
              {data?.description && data.description.length > 100 && (
                <Pressable onPress={toggleDescription}>
                  <Text style={[styles.readMore, isExpanded && styles.readLess]}>
                    {isExpanded ? 'Read less' : 'Read more'}
                  </Text>
                </Pressable>
              )}
            </View>

            <View style={styles.actionButtons}>
              <Pressable style={styles.actionButton}>
                <FontAwesome name="map-o" size={24} color="#fff" />
                <Text style={styles.actionText}>View Map</Text>
              </Pressable>
              <Pressable style={styles.actionButton}>
                <FontAwesome name="share" size={24} color="#fff" />
                <Text style={styles.actionText}>Share</Text>
              </Pressable>
              <Pressable style={styles.actionButton}>
                <FontAwesome name="history" size={24} color="#fff" />
                <Text style={styles.actionText}>History</Text>
        </Pressable>
      </View>
      
            <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Issues</Text>
              <View style={styles.issuesGrid}>
                {data?.dimensions?.[0]?.topics.map(renderRelatedTopic)}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator testID="loading-indicator" size="large" color="#007AFF" />
        </View>
      ) : isError ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Error loading topic details</Text>
        </View>
      ) : (
        <SafeAreaView style={styles.header}>
          <Pressable 
            onPress={() => router.back()}
            style={styles.backButton}
            testID="back-button"
          >
            <FontAwesome name="chevron-left" size={20} color="#fff" />
          </Pressable>
        </SafeAreaView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
    backgroundColor: '#000',
    },
    header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    },
    scrollView: {
      flex: 1,
    },
  headerContainer: {
    height: 280, 
    width: '100%',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
  },
  contentWrapper: {
    marginTop: -40,
  },
    content: {
    flex: 1,
      padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: '#000',
  },
  backButton: {
    margin: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  curator: {
    color: '#999',
    fontSize: 14,
    marginBottom: 8,
    },
    title: {
    fontSize: 32,
      fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    },
    description: {
      fontSize: 16,
    color: '#ccc',
      lineHeight: 24,
    marginBottom: 8,
  },
  readMore: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 24,
    opacity: 0.8,
  },
  readLess: {
    opacity: 0.6,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 32,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionButton: {
    alignItems: 'center',
  },
  actionText: {
    color: '#fff',
    marginTop: 8,
    fontSize: 12,
  },
  section: {
    marginBottom: 24,
    },
    sectionTitle: {
    fontSize: 24,
      fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  issuesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  issueCard: {
    width: '48%',
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
      marginBottom: 8,
    },
  issueImage: {
    width: '100%',
    height: '100%',
  },
  issueOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  issueTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    },
    errorText: {
    color: '#fff',
      fontSize: 18,
      textAlign: 'center',
    },
  });