import { useMutation } from '@tanstack/react-query';
import { authService } from '../services';

// Hook for user registration
export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData) => {
      const result = await authService.register(userData);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onSuccess: (data) => {
      console.log('✅ Registration successful:', data.data.user?.username);
    },
    onError: (error) => {
      console.error('❌ Registration failed:', error.message);
    },
  });
};

// Hook for user login  
export const useLogin = () => {
  return useMutation({
    mutationFn: async (credentials) => {
      const result = await authService.login(credentials);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onSuccess: (data) => {
      console.log('✅ Login successful:', data.data.user?.username);
    },
    onError: (error) => {
      console.error('❌ Login failed:', error.message);
    },
  });
};

// Hook for forgot password
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (email) => {
      const result = await authService.forgotPassword(email);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onSuccess: (data) => {
      console.log('✅ Password reset email sent:', data.message);
    },
    onError: (error) => {
      console.error('❌ Forgot password failed:', error.message);
    },
  });
};

// Hook for password reset
export const useResetPassword = () => {
  return useMutation({
    mutationFn: async ({ token, password }) => {
      const result = await authService.resetPassword(token, password);
      if (!result.success) {
        throw new Error(result.message);
      }
      return result;
    },
    onSuccess: (data) => {
      console.log('✅ Password reset successful:', data.message);
    },
    onError: (error) => {
      console.error('❌ Password reset failed:', error.message);
    },
  });
};

// Hook for logout (not a mutation since it's synchronous)
export const useLogout = () => {
  const logout = () => {
    return authService.logout();
  };

  return { logout };
};

// Hook to get current authentication state
export const useAuthState = () => {
  return {
    user: authService.getCurrentUser(),
    isAuthenticated: authService.isAuthenticated(),
  };
};
