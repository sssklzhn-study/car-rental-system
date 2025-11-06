// import axios from 'axios';

// const API_BASE_URL = 'http://localhost:8080/api';

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// export const carAPI = {
//   getAll: () => api.get('/cars'),
//   getAvailable: () => api.get('/cars/available'),
//   getById: (id) => api.get(`/cars/${id}`),
//   create: (car) => api.post('/cars', car),
//   update: (id, car) => api.put(`/cars/${id}`, car),
//   delete: (id) => api.delete(`/cars/${id}`),
//   searchByBrand: (brand) => api.get(`/cars/search?brand=${brand}`),
// };

// export const customerAPI = {
//   getAll: () => api.get('/customers'),
//   getById: (id) => api.get(`/customers/${id}`),
//   getByEmail: (email) => api.get(`/customers/email/${email}`),
//   create: (customer) => api.post('/customers', customer),
//   update: (id, customer) => api.put(`/customers/${id}`, customer),
//   delete: (id) => api.delete(`/customers/${id}`),
// };

// export const rentalAPI = {
//   getAll: () => api.get('/rentals'),
//   getById: (id) => api.get(`/rentals/${id}`),
//   getByCarId: (carId) => api.get(`/rentals/car/${carId}`),
//   getByCustomerId: (customerId) => api.get(`/rentals/customer/${customerId}`),
//   getActive: () => api.get('/rentals/active'),
//   create: (rental) => api.post('/rentals', rental),
//   extend: (id, newEndDate) => api.put(`/rentals/${id}/extend`, newEndDate),
//   complete: (id) => api.put(`/rentals/${id}/complete`),
//   cancel: (id) => api.put(`/rentals/${id}/cancel`),
// };

// export const authAPI = {
//   forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
//   verifyResetCode: (email, code) => api.post('/auth/verify-reset-code', { email, code }),
//   resetPassword: (email, code, newPassword) => api.post('/auth/reset-password', { email, code, newPassword }),
// };

// export default api;
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const carAPI = {
  getAll: () => api.get('/cars'),
  getAvailable: () => api.get('/cars/available'),
  getById: (id) => api.get(`/cars/${id}`),
  create: (car) => api.post('/cars', car),
  update: (id, car) => api.put(`/cars/${id}`, car),
  delete: (id) => api.delete(`/cars/${id}`),
  searchByBrand: (brand) => api.get(`/cars/search?brand=${brand}`),
};

export const customerAPI = {
  getAll: () => api.get('/customers'),
  getById: (id) => api.get(`/customers/${id}`),
  getByEmail: (email) => api.get(`/customers/email/${email}`),
  create: (customer) => api.post('/customers', customer),
  update: (id, customer) => api.put(`/customers/${id}`, customer),
  delete: (id) => api.delete(`/customers/${id}`),
};

export const rentalAPI = {
  getAll: () => api.get('/rentals'),
  getById: (id) => api.get(`/rentals/${id}`),
  getByCarId: (carId) => api.get(`/rentals/car/${carId}`),
  getByCustomerId: (customerId) => api.get(`/rentals/customer/${customerId}`),
  getActive: () => api.get('/rentals/active'),
  create: (rental) => api.post('/rentals', rental),
  extend: (id, newEndDate) => api.put(`/rentals/${id}/extend`, newEndDate),
  complete: (id) => api.put(`/rentals/${id}/complete`),
  cancel: (id) => api.put(`/rentals/${id}/cancel`),
};

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  validate: () => api.post('/auth/validate'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  verifyResetCode: (email, code) => api.post('/auth/verify-reset-code', { email, code }),
  resetPassword: (email, code, newPassword) => api.post('/auth/reset-password', { email, code, newPassword }),
};

export default api;