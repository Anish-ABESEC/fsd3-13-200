import BookList from "./components/BookList";
import { MyButton } from "./components/MyButton"; // 1. Import karein (folder path check kar lein)

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900">List of Books</h2>
        
        
        <MyButton />
      </div>

      <BookList />
    </div>
  );
}

export default App;