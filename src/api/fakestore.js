import axios from 'axios';

const api = axios.create({ baseURL: 'https://fakestoreapi.com' });

export const ProductsAPI = {
  list: () => api.get('/products').then(res => res.data),
  get: (id) => api.get(`/products/${id}`).then(res => res.data),
  create: (data) => api.post('/products', data).then(res => res.data),
  update: (id, data) => api.put(`/products/${id}`, data).then(res => res.data),
  remove: (id) => api.delete(`/products/${id}`).then(res => res.data)
};
