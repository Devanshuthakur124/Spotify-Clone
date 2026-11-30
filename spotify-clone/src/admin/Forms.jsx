import React from 'react'
import { useState } from 'react'
import { collection, addDoc } from "firebase/firestore";
import { db } from '../firebase/firebase';

const Forms = () => {
  const init = {
    productname: "",
    price: "",
    category: "",
    brand: "",
  };
  const [formData, setFormData] = useState(init);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { value, name } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const save = async (e) => {
    e.preventDefault();
    setStatus("");

    if (!formData.productname.trim() || !formData.price.trim()) {
      setStatus("Product name and price are required.");
      return;
    }

    try {
      await addDoc(collection(db, "products"), {
        productname: formData.productname.trim(),
        price: formData.price.trim(),
        category: formData.category.trim(),
        brand: formData.brand.trim(),
      });
      setFormData(init);
      setStatus("Product saved successfully.");
    } catch (err) {
      console.error("Error adding document:", err);
      setStatus("Failed to save product.");
    }
  };

  return (
    <div className="py-3">
      <h3 className="mb-4 text-2xl font-medium">Add Products</h3>
      <form onSubmit={save}>
        <div className="mb-3">
          <label className="mb-2 block font-medium">Name</label>
          <input
            type="text"
            name="productname"
            value={formData.productname}
            required
            className="border border-gray-200 focus:outline-none h-8 px-2"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="mb-2 block font-medium">Price</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            required
            className="border border-gray-200 focus:outline-none h-8 px-2"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="mb-2 block font-medium">Brand</label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            className="border border-gray-200 focus:outline-none h-8 px-2"
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="mb-2 block font-medium">Category</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            className="border border-gray-200 focus:outline-none h-8 px-2"
            onChange={handleChange}
          />
        </div>
        {status && <p className="mb-3 text-sm font-medium">{status}</p>}
        <button type="submit" className="bg-slate-950 px-4 py-2 rounded-sm text-white">
          Save
        </button>
      </form>
    </div>
  );
};

export default Forms