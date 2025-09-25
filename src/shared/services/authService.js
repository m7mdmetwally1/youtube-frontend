import api from './api';
import tokenManager from './tokenManager';

class AuthService {
  constructor() {
    this.user = null;
  }
    
  async register(userData) {
    try {
      const response = await api.post('/users/register', userData);
      
      if (response.data.token) {
        tokenManager.setToken(response.data.token);
        this.user = response.data.user;
      }
      
      return {
        success: true,
        data: response.data,
        message: response.data.message || 'Registration successful!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Registration failed. Please try again.'
      };
    }
  }

  
  async login(credentials) {
    try {
      const response = await api.post('/users/login', credentials);
      
      if (response.data.token) {
        tokenManager.setToken(response.data.token);
        this.user = response.data.user;
      }
      
      return {
        success: true,
        data: response.data,
        message: response.data.message || 'Login successful!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Login failed. Please check your credentials.'
      };
    }
  }

  async forgotPassword(email) {
    try {
      const response = await api.post('/users/forgot-password', { email });
      
      return {
        success: true,
        message: response.data.message || 'Password reset email sent!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Failed to send password reset email.'
      };
    }
  }

  async resetPassword(token, newPassword) {
    try {
      const response = await api.post(`/users/reset-password/${token}`, {
        password: newPassword
      });
      
      return {
        success: true,
        message: response.data.message || 'Password reset successful!'
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Password reset failed.'
      };
    }
  }

  logout() {
    tokenManager.setToken(null);
    this.user = null;
    
    window.location.href = '/login';
    
    return {
      success: true,
      message: 'Logged out successfully'
    };
  }

  getCurrentUser() {
    return this.user;
  }

  isAuthenticated() {
    const token = tokenManager.getToken();
    return !!(token && this.user);
  }
}

export default new AuthService();
