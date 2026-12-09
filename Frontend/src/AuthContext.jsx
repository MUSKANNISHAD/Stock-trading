import { createContext, useContext, useState } from "react";
import clientServer from "./clientServer.js";

const MyContext = createContext();

export const useAuth = () => {
    return useContext(MyContext);
};

export const MyProvider = ({ children }) => {

    const [isLogin, setIsLogin] = useState(true);

    const handleRegister = async (username, email, password) => {
        const response = await clientServer.post("/register", {
            username,
            email,
            password
        });
        return response.data;
    };

    const handlelogin = async (email, password) => {
        const response = await clientServer.post("/login", {
            email,
            password
        });
        setIsLogin(true);
        return response.data;
    };

    return (
        <MyContext.Provider
            value={{
                isLogin,
                setIsLogin,
                handleRegister,
                handlelogin
            }}
        >
            {children}
        </MyContext.Provider>
    );
};