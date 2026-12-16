import { useState } from "react";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) throw new Error("Unable to fetch products");
  const data = await resp.json();
  console.log(data.products);
  return data.products;
};

const ProductList = () => {
  const [mProducts, setMProducts] = useState([]);

  const handleClick = async () => {
    const p = await fetchProducts();
    setMProducts(p);
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
      >
        Load Products
      </button>
      <h1>Products Found : {mProducts.length}</h1>
    </>
  );
};
export default ProductList;