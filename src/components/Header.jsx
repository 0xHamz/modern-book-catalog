import SearchBar from "./SearchBar";

export default function Header({ search, setSearch }) {
  return (
    <header className="max-w-7xl mx-auto  p-8">
      <div className="flex items-center justify-between pl-4 gap-4">
        
        {/* KIRI: Logo + Nama */}
        <div className="flex items-center gap-2">
          <span className="text-2xl text-blue-600">
            <i className="bi bi-book-half"></i>
          </span>
          <h5 className="font-bold text-sm hidden md:block whitespace-nowrap
">
            Toko Buku Modern
          </h5>
        </div>

        {/* KANAN: Search + Cart + Auth */}
        <div className="flex items-center gap-3 w-full sm:w-auto ">
          
          {/* Search */}
          <div className="w-72 sm:w-72 lg:w-100">
            <SearchBar value={search} onChange={setSearch} />
          </div>


          {/* Cart */}
          <button className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition text-sm">
            <i className="bi bi-cart4"></i>
          </button>

          {/* Auth */}
          <button className="hidden md:block px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition">
            Masuk
          </button>
          <button className="hidden md:block px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-100 transition">
            Daftar
          </button>
        </div>
      </div>

      
    </header>
  );
}
