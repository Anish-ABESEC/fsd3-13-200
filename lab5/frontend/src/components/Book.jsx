function Book(props) {
  return (
    <div className="max-w-xs overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-shadow duration-300 hover:shadow-lg">
      <img 
        src={props.image} 
        alt={props.name} 
        className="h-64 w-full object-cover" 
      />
      
      <div className="p-4">
        <h1 className="truncate text-lg font-bold text-gray-900">
          {props.name}
        </h1>
        
        <div className="mt-2 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-emerald-600">
            {props.price}
          </h2>
          
          <h2 className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-sm font-medium text-amber-800">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;