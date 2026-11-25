import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { Link } from "react-router";

const ProductList = () => {
  const [productsList, setProductsList] = useState([]);

  const fetchProducts = async () => {
    const querySnapshot = await getDocs(collection(db, "products"));
   
    querySnapshot.forEach((doc) => {
      console.log(`${doc.id} =>`, doc.data());
      setProductsList((prev)=>{
       return[
     ...prev,
            {id:doc.id, ...doc.data()}
    ]
    });
    });
    
   
  };

  const filterByBrand = async (brandName) => {
    const q = query(collection(db, "products"), where("brand", "==", brandName));
    const querySnapshot = await getDocs(q);
    const filtered = [];
    querySnapshot.forEach((doc) => {
       console.log(`${doc.id} =>`, doc.data());
        setProductsList((prev)=>{
          return[
            ...prev,
            {id:doc.id, ...doc.data()}
          ]
        }
      );
      filtered.push(doc.data());
    });
    setProductsList(filtered);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="py-3">
      <h2 className="text-2xl font-semibold mb-4">Product List</h2>
      <div className="space-x-4 mb-6">
        <button onClick={() => filterByBrand("Nike")} className="border p-2 rounded">Nike</button>
        <button onClick={() => filterByBrand("Raymond")} className="border p-2 rounded">Raymond</button>
      </div>

      {productsList.map((product, index) => (
        <div key={index} className="flex items-center border-b py-2">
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