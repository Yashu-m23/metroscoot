import { client } from '@/api-sdk/client.gen';
import { getAuthToken } from './authToken';

export const initApiAuth = () => {
  client.setConfig({
    auth: () => getAuthToken(),
  });
};
