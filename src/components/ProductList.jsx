import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=24")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <>
      <h2 className="mb-4">Products</h2>
      <div className="row g-3">
        {products.map((p) => (
          <div key={p.id} className="col-md-3">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </>
  );
}
