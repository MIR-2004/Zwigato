import { ApiClient } from '@gourmet/utils';
import { API_URL } from '../utils/constants.js';

const client = new ApiClient(API_URL);

export const orderApi = {
  createOrder: async (orderData: any) => {
    return client.post('/orders', orderData);
  },
  getMyOrders: async () => {
    return client.get('/orders/my');
  },
  getOrderById: async (id: string) => {
    return client.get(`/orders/${id}`);
  }
};

export default orderApi;
