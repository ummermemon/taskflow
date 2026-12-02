import api from './api'

const register = async (userData) => {
  const response = await api.post('/register', userData)

  if (response.data.token) {
    localStorage.setItem('taskflow_token', response.data.token)
  }

  return response.data
}

const login = async (credentials) => {
  const response = await api.post('/login', credentials)

  if (response.data.token) {
    localStorage.setItem('taskflow_token', response.data.token)
  }

  return response.data
}

const logout = async () => {
  try {
    const response = await api.post('/logout')
    return response.data
  } finally {
    localStorage.removeItem('taskflow_token')
  }
}

const getCurrentUser = async () => {
  const response = await api.get('/me')
  return response.data
}

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
}

export default authService