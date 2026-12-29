import { useCallback, useEffect, useState } from "react"
import { AuthContext } from "./AuthContext"

import api from "../api/api";

// Pull a readable message out of an Axios error
const getErrorMessage = (error, fallback) =>
    error.response?.data?.message ||
    (error.code === "ECONNABORTED" ? "Request timed out. Try again." : null) ||
    (error.request && !error.response ? "Cannot reach the server." : null) ||
    fallback;

export const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState();//currently authenticated use object
    const [isLoading, setIsLoading] = useState(true);


    //restore the session on page load
    useEffect(() => {
        const restoreSession = async () => {
            try {
                const { data } = await api.get("auth/me");
                setUser(data?.data ?? data?.data?.data ?? null);
            } catch {
            
                setUser(null)
            } finally {
                setIsLoading(false)
            }
        };
        restoreSession()
    }, [])
// Listen for 401 unauthorized events dispatched by the Axios response interceptor
useEffect(()=>{
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
}, []);


    const saveSession = useCallback((data) => {
        console.log("Auth response payload:", data.data);
        const authenticatedUser = data?.data ?? data?.data?.data;
           console.log(authenticatedUser)
        if (!authenticatedUser) {
            throw new Error("Authentication respose is missing user data");
        }

        setUser(authenticatedUser);
        return authenticatedUser;
    }, []);

    const login = useCallback(async ({ email, password }) => {
        try {
            const { data } = await api.post("auth/login", { email, password });
            return saveSession(data);
        } catch (error) {
            if (!error.isAxiosError) throw error; // our own errors keep their real message
            throw new Error(getErrorMessage(error, "Invalid email or password."), { cause: error });
        }
    }, [saveSession]);

    const signup = useCallback(async (payload) => {
        try {
         await api.post("auth/register", payload);
         
        } catch (error) {
            if (!error.isAxiosError) throw error;
            throw new Error(getErrorMessage(error, "Could not create account."), { cause: error });
        }

        // Registration worked; now sign in to get a token
        return login({ email: payload.email, password: payload.password });
    }, []);

    const logout = useCallback(async() => {  //removing the token and setting user to null
        try {
            await api.post("auth/logout")
        } catch {
           throw new Error("You Cannot logout now") 
        }finally{
            setUser(null)
        }
    }, []);

    return (
        <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, signup, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}