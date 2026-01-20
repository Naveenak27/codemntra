import axios from 'axios';
import { ApiResponse } from '../types';
import { mockApiResponse } from './mockData';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// API interceptors for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const fetchImages = async (): Promise<ApiResponse> => {
  try {
    // In production, replace with actual API call
    // const response = await api.get<ApiResponse>('/images');
    // return response.data;
    
    // Mock API response simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockApiResponse);
      }, 800);
    });
  } catch (error) {
    throw new Error('Failed to fetch images');
  }
};

export const updateAltText = async (
  imageId: string,
  field: 'short' | 'long',
  text: string
): Promise<void> => {
  try {
    // In production, replace with actual API call
    // await api.patch(`/images/${imageId}/alt-text`, { field, text });
    
    // Mock implementation
    console.log('Updating alt text:', { imageId, field, text });
  } catch (error) {
    throw new Error('Failed to update alt text');
  }
};

export default api;