import axios from 'axios';

const mockAxiosCreate = jest.fn(() => ({
  defaults: {
    baseURL: 'https://intelligence-api-prod.ent.sdy.ai/v1',
    headers: {
      'x-api-key': '4Jpae6P8WQaqsOehz6yWEaRPK3r8Rcjr6aiURjXG',
      'Content-Type': 'application/json',
    },
  },
  get: jest.fn(),
  interceptors: {
    request: { use: jest.fn() },
    response: { use: jest.fn() },
  },
}));

jest.mock('axios', () => ({
  create: mockAxiosCreate,
}));

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates axios instance with correct configuration', () => {
    const { apiClient } = require('../client');

    expect(mockAxiosCreate).toHaveBeenCalledWith({
      baseURL: 'https://intelligence-api-prod.ent.sdy.ai/v1',
      headers: {
        'x-api-key': expect.any(String),
        'Content-Type': 'application/json',
      },
    });

    expect(apiClient.defaults.baseURL).toBe('https://intelligence-api-prod.ent.sdy.ai/v1');
    expect(apiClient.defaults.headers['x-api-key']).toBe('4Jpae6P8WQaqsOehz6yWEaRPK3r8Rcjr6aiURjXG');
  });
}); 