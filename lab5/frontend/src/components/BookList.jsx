import { books } from "../data.js";
import Book from "./Book";

const BookList = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((item, index) => (
          <li key={item.id || index} className="flex justify-center">
            <Book {...item} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BookList;