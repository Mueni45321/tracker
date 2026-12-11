const API_BASE_URL = 'http://127.0.0.1:8000/api'; // Update this to your backend API URL

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('citracker_token');

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Token ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const errorMessage =
      data.detail ||
      data.error ||
      (typeof data === 'object' ? Object.values(data).flat().join(' ') : 'Request failed');
    throw new Error(errorMessage || `HTTP Error ${response.status}`);
  }

  return data;
}

export const api = {
  // Auth
  login: (credentials) =>
    request('/auth/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (userData) =>
    request('/auth/register/', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  // Income CRUD
  getIncomes: () => request('/incomes/'),
  createIncome: (data) =>
    request('/incomes/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateIncome: (id, data) =>
    request(`/incomes/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteIncome: (id) =>
    request(`/incomes/${id}/`, {
      method: 'DELETE',
    }),

  // Expenses CRUD
  getExpenses: () => request('/expenses/'),
  createExpense: (data) =>
    request('/expenses/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateExpense: (id, data) =>
    request(`/expenses/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteExpense: (id) =>
    request(`/expenses/${id}/`, {
      method: 'DELETE',
    }),

  // Savings Rule
  getSavings: () => request('/savings/'),
  updateSavings: (data) =>
    request('/savings/', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Admin Users
  getAdminUsers: () => request('/admin/users/'),
};

export default api;
