const Product = ({ price, thumbnail, rating, title }) => {
    return (
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200">

            <img
                src={thumbnail}
                alt={title}
                className="w-full h-52 object-contain p-4 bg-gray-50"
            />

            <div className="p-5">

                <h2 className="text-lg font-bold text-gray-800 mb-2">
                    {title}
                </h2>

                <p className="text-green-600 font-bold text-xl mb-2">
                    ${price}
                </p>

                <p className="text-yellow-500 font-semibold mb-4">
                    ⭐ {rating}
                </p>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition">
                    Add to Cart
                </button>

            </div>
        </div>
    );
};

export default Product;