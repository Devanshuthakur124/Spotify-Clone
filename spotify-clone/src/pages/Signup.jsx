import React, { useState } from 'react'
import Container from '../components/global/Container'
import {  createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../firebase/firebase';



const Signup = () => {
  const[formData,setformData]=useState({email:"", password:"",phone:"",fullname:""})
   const handleChange=(e)=>{
  const{value , name}=e.target;
  setformData((prev=>{
    return{
      ...prev,
      [name]:value
    }
  }
))
   }

const signUp=(e)=>{
  e.preventDefault();
createUserWithEmailAndPassword(auth, formData.email,formData.password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    updateProfile(auth.currentUser, {
  displayName:formData.fullname,
  phoneNumber:formData.phone
}).then(() => {
 console.log("profile updated");
}).catch((error) => {
 console.log(error);
});

    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
  });

}



  return (
   <Container>
   <div className="flex justify-center items-center">
<div className="bg-slate-950 p-4 mt-8 w-full max-w-lg text-white">
  <h2 className="mb-5 font-bold text-xl">Sign Up</h2>
  <form>
  <div className="mb-3">
    <label className=" block mb-3 font-medium">Name</label>
    <input type="text" name="fullname" className="w-full h-8 bg-white text-slate-950 focus:outline-none" onChange = {handleChange} />

</div>
<div className="mb-3">
    <label className=" block mb-3 font-medium">Contact</label>
    <input type="text" name="phone" className="w-full h-8 bg-white text-slate-950 focus:outline-none" onChange = {handleChange} />

    </div>
    <div className="mb-3">
    <label className=" block mb-3 font-medium">Email</label>
    <input type="text" name="email" className="w-full h-8 bg-white text-slate-950
     focus:outline-none" onChange={handleChange}/>

    </div>
     <div className="mb-3">
    <label className=" block mb-3 font-medium">Password</label>
    <input type="password" name="password" className="w-full h-8 bg-white text-slate-950
     focus:outline-none" onChange={handleChange}/>

    </div>
    <button onClick={signUp} className="bg-blue-100 px-4 py-2 rounded-sm text-slate-950 font-bold text-sm  ">Sign Up</button>
  </form>
</div>
</div>
   </Container>
  )
}

export default Signup