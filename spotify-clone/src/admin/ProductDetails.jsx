import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchProduct = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);
        if (!active) return;

        if (docSnap.exists()) {
          setProduct(docSnap.data());
        } else {
          setProduct(null);
          setNotFound(true);
        }
      } catch (err) {
        console.error('Failed to fetch product:', err);
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <p className="p-4">Loading product...</p>;
  }

  if (notFound || !product) {
    return <p className="p-4 text-red-600">Product not found.</p>;
  }

  return (
    <div className="p-4 border">
      <h3 className="text-lg font-bold">{product.productname}</h3>
      <p>₹{product.price}</p>
      <p>{product.brand}</p>
      <p>{product.category}</p>
    </div>
  );
};

export default ProductDetails;