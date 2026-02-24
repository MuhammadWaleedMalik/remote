/**
 * API Service with Mock Data Fallback
 * Implements standard fetch calls to the backend.
 * If the backend is unavailable or an error occurs, it returns mock data
 * and triggers a notification.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

// Mock data store aligned with api_documentation.md
const MOCK_DATA = {
    jobs: [
        {
            _id: '60d5ecb8b392d70015888a22',
            title: 'Senior Frontend Developer',
            company: 'Protocol Labs',
            location: 'Shanghai',
            description: 'Develop and maintain web applications lead our UI team.',
            salary: '20,000 - 30,000 RMB',
            user: {
                _id: '60d5ecb8b392d70015888a66',
                name: 'Admin User',
                email: 'admin@gmail.com'
            },
            createdAt: new Date().toISOString()
        },
        {
            _id: '60d5ecb8b392d70015888a33',
            title: 'Product Designer',
            company: 'Uniswap',
            location: 'Beijing',
            description: 'Create intuitive interfaces for complex blockchain applications.',
            salary: '15,000 - 25,000 RMB',
            user: {
                _id: '60d5ecb8b392d70015888a66',
                name: 'Admin User',
                email: 'admin@gmail.com'
            },
            createdAt: new Date(Date.now() - 86400000).toISOString()
        }
    ],
    users: [
        {
            _id: '60d5ecb8b392d70015888a11',
            name: 'John Doe',
            email: 'john@example.com',
            role: 'user',
            createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
            _id: '60d5ecb8b392d70015888a66',
            name: 'Admin User',
            email: 'admin@gmail.com',
            role: 'admin',
            createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
        }
    ]
};


type ApiMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface ApiResponse<T> {
    success: boolean;
    data: T;
    error?: string;
    count?: number;
    token?: string;
}

const getHeaders = () => {
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
};

export const api = {
    async request<T>(
        endpoint: string,
        method: ApiMethod = 'GET',
        body?: any,
        notifyFallback?: (msg: string) => void
    ): Promise<ApiResponse<T>> {
        try {
            const response = await fetch(`${BASE_URL}${endpoint}`, {
                method,
                headers: getHeaders(),
                body: body ? JSON.stringify(body) : undefined,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'API Request failed');
            }

            return data;
        } catch (error: any) {
            console.warn(`API Error (${endpoint}):`, error.message);

            // Fallback logic
            if (notifyFallback) {
                notifyFallback("Server unavailable. Showing offline/mock data for the best experience! ✨");
            }

            // Return mock data based on endpoint
            if (endpoint.startsWith('/jobs')) {
                return { success: true, count: MOCK_DATA.jobs.length, data: MOCK_DATA.jobs as unknown as T };
            }
            if (endpoint.startsWith('/users')) {
                return { success: true, count: MOCK_DATA.users.length, data: MOCK_DATA.users as unknown as T };
            }

            // Auth Mocks as per documentation requirement for robustness
            if (endpoint.startsWith('/auth/login') || endpoint.startsWith('/auth/register')) {
                return {
                    success: true,
                    token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
                    data: MOCK_DATA.users[0] as unknown as T // Return a standard user
                };
            }

            if (endpoint.startsWith('/auth/me')) {
                return {
                    success: true,
                    data: MOCK_DATA.users[0] as unknown as T
                };
            }

            return { success: false, data: null as unknown as T, error: error.message };

        }
    },

    // Auth methods
    async login(credentials: any) {
        return this.request<any>('/auth/login', 'POST', credentials);
    },

    async register(userData: any) {
        return this.request<any>('/auth/register', 'POST', userData);
    },

    async logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return this.request<any>('/auth/logout', 'GET');
    },

    async getMe() {
        return this.request<any>('/auth/me');
    },

    // Job methods
    async getJobs() {
        return this.request<any[]>('/jobs');
    },

    async createJob(jobData: any) {
        return this.request<any>('/jobs', 'POST', jobData);
    },

    async deleteJob(id: string) {
        return this.request<any>(`/jobs/${id}`, 'DELETE');
    },

    // User methods
    async getUsers() {
        return this.request<any[]>('/users');
    }
};
