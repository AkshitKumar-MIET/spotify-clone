import dotenv from "dotenv"
import React, { createContext, useContext, useState, type ReactNode } from "react";


dotenv.config()

const server = process.env.USER_SERVICE as string

export interface User{
    _id: string;
    name: string;
    email: string;
    role: string;
    playlist: string[];
}

interface UserContextType{
    user: User | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined)

interface UserProviderProps{
    children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({children}) => {
    const [user, setUser] = useState<User | null>(null)
    return <UserContext.Provider value={{user}}>{children}</UserContext.Provider>
}

export const useUserData = (): UserContextType => {
    const context = useContext(UserContext)
    if(!context){
        throw new Error("useUserData must be used within a userProvider")
    }
    return context
}