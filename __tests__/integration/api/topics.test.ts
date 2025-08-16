import { apiClient } from '../../../app/src/api/client';
import { topicsApi } from '../../../app/src/api/topics';
import type { Topic, TopicDetail } from '../../../app/src/api/types';

jest.mock('../../../app/src/api/client', () => ({
  apiClient: {
    get: jest.fn(),
  },
}));

const mockApiClient = apiClient as jest.Mocked<typeof apiClient>;

describe('Topics API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getTopics', () => {
    const mockTopics: Topic[] = [
      {
        id: '1',
        name: 'Topic 1',
        images: { medium: 'image1.jpg', thumbnail: 'thumb1.jpg' },
        type: 'topic',
        is_public: true,
      },
    ];

    it('fetches topics with correct parameters', async () => {
      mockApiClient.get.mockResolvedValueOnce({
        data: mockTopics
      });

      const result = await topicsApi.getTopics(0, 20);

      expect(mockApiClient.get).toHaveBeenCalledWith('/topic/curated', {
        params: { offset: 0, limit: 20 },
      });
      expect(result).toEqual({
        items: mockTopics,
        total: mockTopics.length,
        hasMore: false, // Since mockTopics has less than limit items
      });
    });

    it('handles pagination correctly', async () => {
      // Create a full page of mock topics
      const fullPageTopics = Array.from({ length: 20 }, (_, i) => ({
        id: `${i + 1}`,
        name: `Topic ${i + 1}`,
        images: { medium: `image${i + 1}.jpg`, thumbnail: `thumb${i + 1}.jpg` },
        type: 'topic',
        is_public: true,
      }));

      mockApiClient.get.mockResolvedValueOnce({
        data: fullPageTopics
      });

      const result = await topicsApi.getTopics(20, 20);

      expect(mockApiClient.get).toHaveBeenCalledWith('/topic/curated', {
        params: { offset: 20, limit: 20 },
      });
      expect(result.hasMore).toBe(true); // Since we got a full page
      expect(result.total).toBe(40); // 20 current items + 20 offset
    });
  });

  describe('searchTopics', () => {
    const mockSearchResults = {
      result: [
        {
          id: '2',
          name: 'Search Result',
          images: { medium: 'image2.jpg', thumbnail: 'thumb2.jpg' },
          type: 'topic',
          is_public: true,
        },
      ],
    };

    it('searches topics with correct query', async () => {
      mockApiClient.get.mockResolvedValueOnce({ data: mockSearchResults });

      const result = await topicsApi.searchTopics('test query');

      expect(mockApiClient.get).toHaveBeenCalledWith('/topic/search/test query', {
        params: { limit: 20 },
      });
      expect(result).toEqual(mockSearchResults.result);
    });

    it('respects custom limit parameter', async () => {
      mockApiClient.get.mockResolvedValueOnce({ data: mockSearchResults });

      await topicsApi.searchTopics('test', 10);

      expect(mockApiClient.get).toHaveBeenCalledWith('/topic/search/test', {
        params: { limit: 10 },
      });
    });
  });

  describe('getTopicDetails', () => {
    const mockTopicDetail: TopicDetail = {
      id: '3',
      name: 'Detailed Topic',
      description: 'A detailed description',
      images: { medium: 'image3.jpg', thumbnail: 'thumb3.jpg' },
      type: 'topic',
      co_curator: null,
      dimensions: [
        {
          topics: [
            {
              id: '4',
              name: 'Related Topic',
              type: 'topic',
              images: { medium: 'image4.jpg', thumbnail: 'thumb4.jpg' },
            },
          ],
        },
      ],
    };

    it('fetches topic details correctly', async () => {
      mockApiClient.get.mockResolvedValueOnce({ data: mockTopicDetail });

      const result = await topicsApi.getTopicDetails('3');

      expect(mockApiClient.get).toHaveBeenCalledWith('/map/3');
      expect(result).toEqual(mockTopicDetail);
    });

    it('handles errors correctly', async () => {
      const error = new Error('Not found');
      mockApiClient.get.mockRejectedValueOnce(error);

      await expect(topicsApi.getTopicDetails('invalid-id')).rejects.toThrow('Not found');
    });
  });
}); 