const fetchProducts = async () => {
  try {
    const resp = await fetch("https://dummyjson.com/products");

    if (!resp.ok) {
      throw new Error("Unable to fetch products");
    }

    const data = await resp.json();

    console.log(data.products);
  } catch (error) {
    console.error(error);
  }
};

const ProductList = () => {
  return (
    <>
      <button
        onClick={fetchProducts}
        className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm"
      >
        Load Products
      </button>
    </>
  );
};

export default ProductList;