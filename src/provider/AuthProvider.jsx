import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { createContext } from "react";
import { auth } from "../firebase/firebase.init";

export const authContext = createContext(null)

const AuthProvider = ({children}) => {
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth,email, password)
    }
    const loginUser = (email,password) => {
        return signInWithEmailAndPassword(auth,email,password)
    }
    const info = {
        createUser,
        loginUser
    }
    return (
        <  authContext.Provider value={info}>
        {
            children
        }
        </ authContext.Provider >
    );
};

export default AuthProvider;