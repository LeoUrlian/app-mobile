import api from './api';

export type User = {
  id: string;
  name: string;
  email: string;
  plan: string;
  avatar: string;
};

export async function getProfile(): Promise<User> {
  const response = await api.get<User>('/user/profile');
  return response.data;
}

export async function updateProfile(data: Partial<User>): Promise<User> {
  const response = await api.patch<User>('/user/profile', data);
  return response.data;
}
