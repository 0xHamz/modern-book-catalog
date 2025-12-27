import { useEffect, useState } from "react";
import { fetchBooks } from "../services/api";
import BookGrid from "../components/BookGrid";
import EmptyState from "../components/EmptyState";
import Header from "../components/Header";

export default function Home() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ TAMBAH

  useEffect(() => {
    setLoading(true);
    fetchBooks().then((data) => {
      setBooks(data);
      setLoading(false);
    });
  }, []);

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header search={search} setSearch={setSearch} />

      <div className="max-w-7xl mx-auto p-4 mt-6">
        {/* =========================
            RENDER LOGIC YANG BENAR
           ========================= */}

        {/* 1️⃣ LOADING → SKELETON */}
        {loading && (
          <BookGrid books={[]} loading={true} />
        )}

        {/* 2️⃣ DATA ADA */}
        {!loading && filteredBooks.length > 0 && (
          <BookGrid books={filteredBooks} loading={false} />
        )}

        {/* 3️⃣ DATA KOSONG → EMPTY STATE */}
        {!loading && filteredBooks.length === 0 && (
          <EmptyState keyword={search} />
        )}
      </div>
    </div>
  );
}
