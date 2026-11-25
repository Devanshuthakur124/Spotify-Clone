import React from 'react'
import {  signInWithEmailAndPassword } from "firebase/auth";
import { useState } from 'react'
import Container from '../components/global/Container'
import { auth } from '../firebase/firebase';


const Signin = () => {

  
const [formData,setFormData] = useState({email:"",password:""})
const handleChange = (e) => {
const {value,name} = e.target;
setFormData((prev) => { 
  return{
    ...prev,
    [name]:value
  }
})
}

const signIn =(e) =>{
  e.preventDefault();
  signInWithEmailAndPassword(auth, formData.email, formData.password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user);
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
  });
}

  return (
    <Container>
   <div className="flex justify-center items-center">
<div className="bg-slate-950 p-4 mt-8 w-full max-w-lg text-white">
  <h2 className="mb-5 font-bold text-xl">Sign In</h2>
  <form>
    <div className="mb-3">
    <label className=" block mb-3 font-medium">Email</label>
    <input type="text" name="email" className="w-full h-8 bg-white text-slate-950 focus:outline-none" onChange={handleChange}  />

    </div>
     <div className="mb-3">
    <label className=" block mb-3 font-medium">Password</label>
    <input type="password" name="password" className="w-full h-8 bg-white text-slate-950 focus:outline-none" onChange={handleChange}  />

    </div>
    <button onClick={signIn} className="bg-blue-100 px-4 py-2 rounded-sm text-slate-950 font-bold text-sm ">Sign In</button>
  </form>
</div>
</div>
   </Container>
  )
}

export default Signin