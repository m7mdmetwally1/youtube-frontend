import { QueryClient } from '@tanstack/react-query';

// Create and configure React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cache time: how long to keep data in cache when not in use
      staleTime: 5 * 60 * 1000, // 5 minutes - data stays fresh for 5 min
      gcTime: 10 * 60 * 1000, // 10 minutes - garbage collect after 10 min (was cacheTime)
      
      // Retry configuration
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors (client errors)
        if (error?.message?.includes('400') || error?.message?.includes('401') || 
            error?.message?.includes('403') || error?.message?.includes('404')) {
          return false;
        }
        // Retry up to 2 times for network/server errors
        return failureCount < 2;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Exponential backoff
      
      // Disable automatic refetching (we'll control it manually)
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      refetchOnMount: true,
    },
    mutations: {
      // Retry configuration for mutations (API calls)
      retry: (failureCount, error) => {
        // Never retry auth mutations on client errors
        if (error?.message?.includes('400') || error?.message?.includes('401') || 
            error?.message?.includes('403') || error?.message?.includes('409')) {
          return false;
        }
        // Retry once for network errors
        return failureCount < 1;
      },
      retryDelay: 1000, // 1 second delay before retry
    },
  },
});

export default queryClient;
