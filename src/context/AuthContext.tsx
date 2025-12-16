import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
    id: string;
    name: string;
    email?: string;
    hasProfile?: boolean;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (method: 'google' | 'whatsapp' | 'phone') => Promise<void>;
    logout: () => void;
    updateProfile: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('astrology_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (method: 'google' | 'whatsapp' | 'phone') => {
        try {
            console.log(`Logging in via ${method}`);
            // In a real app, we would get a token from the provider first
            // For MVP, we pass the method as identity provider

            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    method,
                    email: method === 'google' ? 'test@example.com' : undefined,
                    phone: method === 'phone' || method === 'whatsapp' ? '9876543210' : undefined
                })
            });

            if (!res.ok) throw new Error('Login failed');

            const data = await res.json();
            setUser(data.user);
            localStorage.setItem('astrology_user', JSON.stringify(data.user));
            // Store token if needed: localStorage.setItem('token', data.token);

        } catch (error) {
            console.error('Login Error:', error);
            // Fallback for demo if offline
            // setTimeout mock here if absolutely necessary, but preferring real error for now
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('astrology_user');
    };

    const updateProfile = () => {
        if (user) {
            const updatedUser = { ...user, hasProfile: true };
            setUser(updatedUser);
            localStorage.setItem('astrology_user', JSON.stringify(updatedUser));
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, updateProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
