//productlist19

import { use } from "react";
import Product from "./Product";

const fetchProducts = async () => {
  const resp = await fetch("https://dummyjson.com/products");
  if (!resp.ok) throw new Error("Unable to fetch products");
  const data = await resp.json();
  console.log(data.products);
  return data.products;
};

const fetchPromise = fetchProducts();

const ProductList19 = () => {
  const mProducts = use(fetchPromise);
  
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-900">
          Products Found : {mProducts.length}
        </h1>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {mProducts.map((item) => (
          <div key={item.id ?? item.title} className="flex justify-center">
            <Product {...item} />
          </div>
        ))}
      </div>
    </section>
  );
};
export default ProductList19;