// react-client/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { useQuery, useApolloClient } from "@apollo/client/react";
import { IS_LOGGED_IN, ME } from "../graphql.js";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const client = useApolloClient();
    const { data, loading, refetch } = useQuery(IS_LOGGED_IN);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        if (data) {
            setIsLoggedIn(data.isLoggedIn);
        }
    }, [data]);

    const login = async () => {
        await refetch();
        await client.resetStore();
    };

    const logout = async () => {
        await client.resetStore();
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
