import { ApiClient } from '@gourmet/utils';
import { API_URL } from '../utils/constants.js';

const client = new ApiClient(API_URL);

export const restaurantApi = {
  getRestaurants: async () => {
    return client.get('/restaurants');
  },
  getRestaurantById: async (id: string) => {
    return client.get(`/restaurants/${id}`);
  }
};

export default restaurantApi;
