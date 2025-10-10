"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Header />
      <main className="min-h-screen p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-gray-50">
        {loading ? (
          <div className="col-span-full text-center text-lg text-gray-500">
            Loading products...
          </div>
        ) : (
          products.map((product) => (
            
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </main>
      <Footer />
    </>
  );
}
