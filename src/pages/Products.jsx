import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import { useTheme } from "../contexts/ThemeContext";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { theme } = useTheme();

  useEffect(() => {
    const getProducts = async () => {
      const response = await axios.get("http://localhost:3000/products");
      setProducts(response.data);
    };
    getProducts();
  }, []);

  return (
    <div
      className={`min-h-screen px-4 py-8 md:px-6 lg:px-8 ${theme === "light" ? "bg-slate-50" : "bg-slate-950"}`}
    >
      <div className="mx-auto max-w-7xl">
        <h1
          className={`mb-6 text-2xl font-bold md:text-3xl ${theme === "light" ? "text-slate-900" : "text-white"}`}
        >
          Barcha mahsulotlar
        </h1>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products.map((item) => (
            <Card
              key={item.id}
              id={item.id}
              image={item.image}
              price={item.price}
              title={item.title}
              info={item.info}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
