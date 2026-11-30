import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { Link } from "react-router";

const ProductList = () => {
  const [productsList, setProductsList] = useState([]);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      setError("");
      const querySnapshot = await getDocs(collection(db, "products"));
      const items = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProductsList(items);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError("Failed to load products.");
    }
  };

  const filterByBrand = async (brandName) => {
    try {
      setError("");
      const q = query(collection(db, "products"), where("brand", "==", brandName));
      const querySnapshot = await getDocs(q);
      const filtered = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProductsList(filtered);
    } catch (err) {
      console.error("Failed to filter products:", err);
      setError("Failed to filter products.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="py-3">
      <h2 className="text-2xl font-semibold mb-4">Product List</h2>
      <div className="space-x-4 mb-6">
        <button onClick={fetchProducts} className="border p-2 rounded">All</button>
        <button onClick={() => filterByBrand("Nike")} className="border p-2 rounded">Nike</button>
        <button onClick={() => filterByBrand("Raymond")} className="border p-2 rounded">Raymond</button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      {productsList.map((product) => (
        <div key={product.id} className="flex items-center border-b py-2">
          <div className="w-1/4 p-4">
            <h3 className="text-lg font-bold">{product.productname}</h3>
            <p>₹{product.price}</p>
            <p>{product.brand}</p>
            <p>{product.category}</p>
            <Link className="bg-blue-400 inline-block border p-3" to={`/admin/product/${product.id}`}>View More</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;