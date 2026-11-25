import React from 'react'
import { useParams } from 'react-router'
import { doc, getDoc } from "firebase/firestore";
import { db } from '../firebase/firebase';
import { useEffect } from 'react';
import { useState } from 'react';

const ProductDetails = () => {
    const { id }=useParams();
    const [product, setProduct] =useState(null);
    const fetchProduct= async()=>{
        const docRef = doc(db, "products",id);
        const docSnap = await getDoc(docRef);

if (docSnap.exists()) {
  console.log("Document data:", docSnap.data());
  setProduct(docSnap.data());
} else {
  // docSnap.data() will be undefined in this case
  console.log("No such document!");
}
    }
    useEffect(()=>{
        fetchProduct();
    }, [])
  return (
    <div>
    {
        product&&
          <div className="p-4 border">
            <h3 className="text-lg font-bold">{product.productname}</h3>
            <p>₹{product.price}</p>
            <p>{product.brand}</p>
            <p>{product.category}</p>
        </div>
    }
    </div>
  )
}

export default ProductDetails