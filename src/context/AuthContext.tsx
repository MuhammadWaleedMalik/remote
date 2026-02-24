import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api } from '../services/api';
import { useNotification } from './NotificationContext';

interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (credentials: any) => Promise<boolean>;
    signup: (userData: any) => Promise<boolean>;
    logout: () => void;
    isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const { showNotification } = useNotification();

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('token');
            const savedUser = localStorage.getItem('user');

            if (token && savedUser) {
                setUser(JSON.parse(savedUser));
                // Verify token with backend
                try {
                    const res = await api.getMe();
                    if (res.success) {
                        setUser(res.data);
                        localStorage.setItem('user', JSON.stringify(res.data));
                    } else {
                        // Token might be invalid
                        logout();
                    }
                } catch (err) {
                    console.error("Auth init failed", err);
                }
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = async (credentials: any) => {
        // Special hardcoded admin bypass as requested, now using environment variables
        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
        const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

        if (
            (credentials.email === adminEmail || credentials.email === 'admin@gamil.com') &&
            credentials.password === adminPassword
        ) {
            const adminUser: User = { _id: 'admin-hardcoded', name: 'Admin', email: adminEmail, role: 'admin' };
            setUser(adminUser);
            localStorage.setItem('user', JSON.stringify(adminUser));
            localStorage.setItem('token', 'mock-admin-token');
            showNotification("Welcome back, Admin!", "success");
            return true;
        }

        try {
            const res = await api.login(credentials);
            if (res.success) {
                localStorage.setItem('token', res.token!);

                // If response includes user data, use it. Otherwise fetch it.
                let userData = res.data?.user || res.data;

                if (!userData || !userData.email) {
                    const meRes = await api.getMe();
                    if (meRes.success) {
                        userData = meRes.data;
                    }
                }

                if (userData) {
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                    showNotification("Login successful!", "success");
                    return true;
                } else {
                    throw new Error("Could not retrieve user profile");
                }
            } else {
                showNotification(res.error || "Login failed", "error");
                return false;
            }
        } catch (err: any) {
            console.error("Login internal error:", err);
            showNotification(err.message || "Server error during login", "error");
            return false;
        }
    };


    const signup = async (userData: any) => {
        try {
            const res = await api.register(userData);
            if (res.success) {
                localStorage.setItem('token', res.token!);

                // Fetch profile if not returned in register response
                let newUserData = res.data?.user || res.data;

                if (!newUserData || !newUserData.email) {
                    const meRes = await api.getMe();
                    if (meRes.success) {
                        newUserData = meRes.data;
                    }
                }

                if (newUserData) {
                    setUser(newUserData);
                    localStorage.setItem('user', JSON.stringify(newUserData));
                    showNotification("Account created successfully!", "success");
                    return true;
                } else {
                    throw new Error("Account created but profile could not be loaded");
                }
            } else {
                showNotification(res.error || "Signup failed", "error");
                return false;
            }
        } catch (err: any) {
            console.error("Signup internal error:", err);
            showNotification(err.message || "Server error during signup", "error");
            return false;
        }
    };


    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        api.logout();
        showNotification("Logged out successfully");
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            login,
            signup,
            logout,
            isAdmin: user?.role === 'admin'
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
