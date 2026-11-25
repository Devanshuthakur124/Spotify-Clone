 import { createContext,useEffect,useState } from "react";

 import{ onAuthStateChanged } from "firebase/auth"
import { auth } from "../firebase/firebase";
 
 const AuthContext=createContext();
 export const AuthProvider=({ children })=>{
     const [user,setUser]=useState();

const checkUserStatus = () =>{
  onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in, see docs for a list of available properties
    // https://firebase.google.com/docs/reference/js/auth.user
    const uid = user.uid;
    console.log(user)
   setUser({
     fullName: user.displayName,
     email:user.email,
     uid:user.uid
   })

  } else {
    // User is signed out
    // ...
    console.log("user not logged in")
  }
});
}
//useEffect()
//useEffect(() => {} , [])
useEffect(()=>{
  checkUserStatus();
},[])
    return(
        <AuthContext.Provider value={{
            user
        }}>
        {children}

        </AuthContext.Provider>
    )
 }
 export default AuthContext;