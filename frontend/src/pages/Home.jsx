import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map(product => (
        <div key={product._id} className="p-4 border rounded shadow">
          <img src={product.image} alt={product.name} className="h-40 w-full object-cover" />
          <h2 className="text-lg font-semibold">{product.name}</h2>
          <p>${product.price}</p>
          <button className="bg-blue-600 text-white px-4 py-2 mt-2 rounded">Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
