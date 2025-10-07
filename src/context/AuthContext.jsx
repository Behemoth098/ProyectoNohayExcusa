import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (loggedInUser) {
            setUser(JSON.parse(loggedInUser));
            setIsAuthenticated(true);
        }
    }, []);

    const register = (newUser) => {
        let users = JSON.parse(localStorage.getItem('users')) || [];

        if (users.find(u => u.email === newUser.email)) {
            return { success: false, message: 'El correo electrónico ya está registrado.' };
        }
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        return { success: true, message: 'Registro exitoso. Por favor, inicia sesión.' };
    };

    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            localStorage.setItem('loggedInUser', JSON.stringify(foundUser));
            setUser(foundUser);
            setIsAuthenticated(true);
            return { success: true, message: 'Inicio de sesión exitoso.' };
        } else {
            return { success: false, message: 'Credenciales incorrectas.' };
        }
    };

    const logout = () => {
        localStorage.removeItem('loggedInUser');
        setUser(null);
        setIsAuthenticated(false);
    };

    const contextValue = {
        user,
        isAuthenticated,
        register,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);