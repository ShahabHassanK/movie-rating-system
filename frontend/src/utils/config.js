// Determine API base URL based on environment
const getApiBaseUrl = () => {
    // If running in Kubernetes/production, use relative path
    if (process.env.NODE_ENV === 'production') {
        return window.location.origin;
    }
    // For local development
    return 'http://localhost:5000';
};

export const API_BASE_URL = getApiBaseUrl();
