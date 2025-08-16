import { apiClient } from './client';
import type { Topic } from './types';
import type { TopicDetail } from './types';

export const topicsApi = {
  getTopics: async (offset: number = 0, limit: number = 20): Promise<{
    items: Topic[];
    total: number;
    hasMore: boolean;
  }> => {
    const response = await apiClient.get<Topic[]>(`/topic/curated`, {
      params: { offset, limit }
    });
    
    return {
      items: response.data,
      total: response.data.length + (offset > 0 ? offset : 0), // Estimate total based on current page
      hasMore: response.data.length === limit // If we got a full page, assume there might be more
    };
  },

  searchTopics: async (query: string, limit: number = 20) => {
    const response = await apiClient.get<{ result: Topic[] }>(`/topic/search/${query}`, {
      params: { limit }
    });
    return response.data.result;
  },

  getTopicDetails: async (topicId: string): Promise<TopicDetail> => {
    const response = await apiClient.get<TopicDetail>(`/map/${topicId}`);
    return response.data;
  }
};