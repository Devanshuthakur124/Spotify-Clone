import React from 'react'
import { useState } from 'react'
import { collection, addDoc } from "firebase/firestore";
import { db } from '../firebase/firebase';

const Forms = () => {
const init={
  productname:null,
  price:null,
  categories:null,
  brand:null
}
 const [formData,setFormData] = useState(init)
 const handleChange = (e) => {
 const {value,name} = e.target;
 setFormData((prev) => { 
   return{
     ...prev,
     [name]:value
   }
 })
 }
 const save= async(e)=> {
  e.preventDefault();
  try {
  const docRef = await addDoc(collection(db, "products"),
formData);
  console.log("Document written with ID: ", docRef.id);
} catch (e) {
  console.error("Error adding document: ", e);
}
 }

  return (
    <div className="py-3">
  <h3 className="mb-4 text-2xl font-medium">Add Products</h3>
  <form>
    <div className="mb-3">
    <label className="mb-2 block font-medium">Name</label>
  
    <input type="text" name="productname"
    className="border border-gray-200 focus:outline-none h-8 "
    onChange={handleChange} />

    </div>
      <div className="mb-3">
    <label className="mb-2 block font-medium">Price</label>
  
    <input type="text" name="price"
    className="border border-gray-200 focus:outline-none h-8"
    onChange={handleChange}  />

    </div>
      <div className="mb-3">
    <label className="mb-2 block font-medium">Brand</label>
  
    <input type="text" name="brand"
    className="border border-gray-200 focus:outline-none h-8"
    onChange={handleChange} />
     

    </div>
      <div className="mb-3">
    <label className="mb-2 block font-medium">Categories</label>
  
    <input type="text" name="categories"
    className="border border-gray-200 focus:outline-none h-8"
    onChange={handleChange}  />
    

    </div>
    <button onClick={save} className="bg-slate-950 px-4 py-2
     rounded-sm text-white">Save</button>
  </form>
    </div>
  )
}

export default Forms