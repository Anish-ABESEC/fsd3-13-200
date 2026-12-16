import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList = () => {

    const [mProducts, setMProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchProducts = async () => {

            try {
                const resp = await fetch("https://dummyjson.com/products");

                if (!resp.ok) {
                    throw new Error("Unable to fetch products");
                }

                const data = await resp.json();

                setMProducts(data.products);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();

    }, []);

    if (loading) {
        return (
            <h2 className="text-center text-2xl font-bold mt-10">
                Loading Products...
            </h2>
        );
    }

    if (error) {
        return (
            <h2 className="text-center text-red-600 text-xl mt-10">
                {error}
            </h2>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
                Products Found : {mProducts.length}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {mProducts.map((product) => (

                    <Product
                        key={product.id}
                        title={product.title}
                        price={product.price}
                        rating={product.rating}
                        thumbnail={product.thumbnail}
                    />

                ))}

            </div>

        </div>
    );
};

export default ProductList;