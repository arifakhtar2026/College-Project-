import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vanaYatraToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('vanaYatraToken');
      localStorage.removeItem('vanaYatraUser');
      window.location.href = '/login';
    }
    return Promise.reject(err.response?.data || err);
  }
);

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

// Destinations
export const destinationsAPI = {
  getAll: (params) => api.get('/destinations', { params }),
  getById: (id) => api.get(`/destinations/${id}`),
  getFeatured: () => api.get('/destinations/featured'),
  create: (data) => api.post('/destinations', data),
  update: (id, data) => api.put(`/destinations/${id}`, data),
  delete: (id) => api.delete(`/destinations/${id}`),
  getRecommended: (interests) => api.post('/destinations/recommend', { interests }),
};

// Bookings
export const bookingsAPI = {
  create: (data) => api.post('/bookings', data),
  getMyBookings: () => api.get('/bookings/my'),
  getById: (id) => api.get(`/bookings/${id}`),
  cancel: (id) => api.put(`/bookings/${id}/cancel`),
  getAll: () => api.get('/bookings'),
};

// Guides
export const guidesAPI = {
  getAll: (params) => api.get('/guides', { params }),
  getById: (id) => api.get(`/guides/${id}`),
  register: (data) => api.post('/guides/register', data),
  update: (data) => api.put('/guides/profile', data),
  getMyProfile: () => api.get('/guides/me'),
  getBookings: () => api.get('/guides/bookings'),
};

// Reviews
export const reviewsAPI = {
  create: (data) => api.post('/reviews', data),
  getForDestination: (destId) => api.get(`/reviews/destination/${destId}`),
  getAll: () => api.get('/reviews'),
  delete: (id) => api.delete(`/reviews/${id}`),
};

// Wishlist
export const wishlistAPI = {
  add: (destId) => api.post('/wishlist', { destinationId: destId }),
  remove: (destId) => api.delete(`/wishlist/${destId}`),
  get: () => api.get('/wishlist'),
};

// Admin
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  getGuides: () => api.get('/admin/guides'),
  approveGuide: (id) => api.put(`/admin/guides/${id}/approve`),
  rejectGuide: (id) => api.put(`/admin/guides/${id}/reject`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getDestinations: () => api.get('/admin/destinations'),
  approveDestination: (id) => api.put(`/admin/destinations/${id}/approve`),
};

export default api;
