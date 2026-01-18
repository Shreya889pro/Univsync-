import { useState, useEffect } from 'react';

// Dummy user data
const DUMMY_USER = {
    email: 'test@example.com',
    password: 'password123',
    name: 'Test User',
};

export const useAuth = () => {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 300);
    }, []);

    // Login function
    const login = (email, password) => {
        if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
            setUser(DUMMY_USER);
            localStorage.setItem('user', JSON.stringify(DUMMY_USER));
            return true;
        }
        return false;
    };

    // Logout function
    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
    };

    return { user, loading, login, logout };
};
