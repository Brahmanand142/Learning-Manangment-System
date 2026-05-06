import { createContext, useState } from "react";
import React from 'react'

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const userInfo = localStorage.getItem('userInfoLms') ? JSON.parse(localStorage.getItem('userInfoLms')) : null;
    const [user, setUser] = useState(userInfo);

    const login = (user) => {
        setUser(user);
        // setUser(login);
        // localStorage.setItem('userInfo', JSON.stringify(login));
    };
    const logout = () => {
        setUser(null);
        localStorage.removeItem('userInfoLms');
    }

    return (
        <AuthContext.Provider value={{
             user, setUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}