import { useState } from "react";

export const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Decrease Button */}
      <button
        onClick={handleDecrement}
        disabled={count === 0}
        className="cursor-pointer rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-red-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-red-600"
      >
        Decrease (-)
      </button>

      {/* Current Number Display */}
      <span className="min-w-[3rem] text-center text-2xl font-bold text-gray-800">
        {count}
      </span>

      {/* Increase Button */}
      <button
        onClick={handleIncrement}
        className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-95"
      >
        Increase (+)
      </button>
    </div>
  );
};