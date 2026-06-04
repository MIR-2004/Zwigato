import { ApiClient } from '@gourmet/utils';
import { API_URL } from '../utils/constants.js';

const client = new ApiClient(API_URL);

export const authApi = {
  login: async (credentials: any) => {
    return client.post('/auth/login', credentials);
  },
  register: async (details: any) => {
    return client.post('/auth/register', details);
  },
  getProfile: async () => {
    return client.get('/auth/profile');
  },
  updateProfile: async (updates: any) => {
    return client.put('/auth/profile', updates);
  }
};

export default authApi;
