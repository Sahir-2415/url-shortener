import { createContext ,useContext} from "react";
import {useState,useEffect} from 'react'
import { refreshSession } from "../api/auth.js";
const AuthContext =createContext(null);
// creates a context that can be shared accross components , basically can be considered as a central place where we can store info


export function AuthProvider({children}){
    const [accessToken,setAccessToken]=useState(null);
    //stores the access token returned by backend
    const [user,setUser]=useState(null);
    // stores the logged in user's info
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const restoreSession=async()=>{
            try{
                const data=await refreshSession()
                setAccessToken(data.accessToken)
            }catch(error){
                setAccessToken(null);
            }finally{
                setLoading(false);
                //once check finishes loading becomes false
            }
        }
        restoreSession();
    },[])

    return(
        <AuthContext.Provider
            value={{
                accessToken,setAccessToken,
                user,setUser,loading
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

// custom Hook
export function useAuth(){
    return useContext(AuthContext);
}

export default AuthContext;

// authContext is used to pass the information to components without using prop drilling