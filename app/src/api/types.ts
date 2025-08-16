export interface Topic {
    id: string;
    name: string;
  description?: string;
    images: {
      medium: string;
    thumbnail: string;
    };
  type: string;
  is_public: boolean;
  }
  
export interface RelatedTopic {
  id: string;
  name: string;
  type: string;
  images: {
    medium: string;
    thumbnail: string;
  };
  }
  
export interface TopicDetail {
  id: string;
  name: string;
  description: string;
  images: {
    medium: string;
    thumbnail: string;
  };
  type: string;
  co_curator: string | null;
  dimensions: Array<{
    topics: RelatedTopic[];
  }>;
  }