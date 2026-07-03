import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const role = localStorage.getItem('role');
        const email = localStorage.getItem('email');
        const userId = localStorage.getItem('userId');
        if (role) {
            setUser({ role, email, userId });
        }
    }, []);

    const login = (userData) => {
        localStorage.setItem('role', userData.role);
        localStorage.setItem('email', userData.email);
        localStorage.setItem('userId', userData.id);
        setUser({ role: userData.role, email: userData.email, userId: userData.id });
    };

    const logout = () => {
        localStorage.removeItem('role');
        localStorage.removeItem('email');
        localStorage.removeItem('userId');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
