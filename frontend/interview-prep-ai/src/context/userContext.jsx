import React, { createContext,useState, useEffect } from "react";
import axiosInstance from "../utils/axiosinstance";
import { API_PATHS } from "../utils/apiPaths";

export const UserContext = createContext();
const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); //Now state to tract loading

    useEffect(() => {
        if (user) return; // If user is already set, no need to fetch again
        const accessToken = localStorage.getItem("token");

        if (!accessToken) {
            setLoading(false); // No token, so no need to fetch user
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await axiosInstance.get(
                    API_PATHS.AUTH.GET_PROFILE,
                );
                setUser(response.data);
            } catch (error) {
                console.error("User not authenticated", error);
                clearUser(); // Clear user if not authenticated
            } finally {
                setLoading(false); // Set loading to false after fetch attempt
            }
        };

        fetchUser();
    }, [user]);

    const updateUser = (userData) => {
        setUser(userData);
        localStorage.setItem("token", userData.token); // Store token in localStorage
        setLoading(false); // Set loading to false after updating user
    };

    const clearUser = () => {
        setUser(null);
        localStorage.removeItem("token");
        setLoading(false); // Set loading to false after clearing user
    };

    return (
        <UserContext value={{ user, loading, updateUser, clearUser }}>
            {children}
        </UserContext>
    );
};

export default UserProvider;
