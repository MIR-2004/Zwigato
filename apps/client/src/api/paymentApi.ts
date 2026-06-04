import { ApiClient } from '@gourmet/utils';
import { API_URL } from '../utils/constants.js';

const client = new ApiClient(API_URL);

export const paymentApi = {
  createPaymentIntent: async (amount: number) => {
    return client.post('/payments/create-intent', { amount });
  }
};

export default paymentApi;
