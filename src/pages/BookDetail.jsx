import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchBookById } from "../services/api";

export default function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchBookById(id).then((data) => {
      setBook(data);
      setSelectedImage(data.thumbnail);
      setLoading(false);
    });
  }, [id]);

  // SKELETON SAAT LOADING
  if (loading) {
    return <BookDetailSkeleton />;
  }

  if (!book) {
    return null;
  }

  const discountedPrice = Math.round(
    book.price - (book.price * book.discountPercentage) / 100
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Link
        to="/"
        className="text-sm text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Kembali ke katalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT – IMAGE */}
        <div>
          <div className="bg-white rounded-2xl shadow-lg p-4 max-w-md mx-auto">
            <img
              src={selectedImage}
              alt={book.title}
              className="w-full max-h-[420px] object-contain rounded-xl transition"
            />
          </div>

          <div className="flex gap-3 mt-4 justify-center flex-wrap">
            {book.images?.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`
                  w-16 h-16 object-cover rounded-lg cursor-pointer border
                  ${
                    selectedImage === img
                      ? "ring-2 ring-blue-500"
                      : "hover:ring-2 hover:ring-blue-300"
                  }
                `}
              />
            ))}
          </div>
        </div>

        {/* RIGHT – CONTENT */}
        <div className="space-y-10">
          <div>
            <h1 className="text-4xl font-bold mb-3">{book.title}</h1>

            <div className="flex items-center gap-4 mb-2">
              <span className="line-through text-gray-400">
                ${book.price}
              </span>
              <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-sm">
                Save {book.discountPercentage}%
              </span>
            </div>

            <div className="text-3xl font-extrabold text-green-600">
              ${discountedPrice}
            </div>
          </div>

          <section className="bg-white rounded-2xl p-8 border shadow-sm">
            <h4 className="text-xl font-semibold mb-6">
              Detail Produk
            </h4>

            <div className="grid grid-cols-2 gap-6">
              <DetailItem label="Brand" value={book.brand} />
              <DetailItem label="Category" value={book.category} />
              <DetailItem label="Rating" value={`⭐ ${book.rating}`} />
              <DetailItem label="Stock" value={book.stock} />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">
              Deskripsi
            </h2>
            <p className="text-gray-700">{book.description}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

/* ========================= */
/* ===== SKELETON UI ======= */
/* ========================= */

function BookDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto p-6 animate-pulse">
      <div className="h-4 w-32 bg-gray-200 rounded mb-6"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* IMAGE SKELETON */}
        <div>
          <div className="h-[420px] bg-gray-200 rounded-2xl mb-4"></div>

          <div className="flex gap-3 justify-center">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-16 h-16 bg-gray-200 rounded-lg"
              ></div>
            ))}
          </div>
        </div>

        {/* CONTENT SKELETON */}
        <div className="space-y-8">
          <div>
            <div className="h-8 w-3/4 bg-gray-200 rounded mb-3"></div>
            <div className="h-6 w-40 bg-gray-200 rounded"></div>
          </div>

          <div className="bg-white rounded-2xl p-8 border shadow-sm space-y-4">
            <div className="h-5 w-40 bg-gray-200 rounded"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded"></div>
            </div>
          </div>

          <div>
            <div className="h-5 w-32 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-5/6 bg-gray-200 rounded mt-2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* HELPER */
function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-gray-400 uppercase">{label}</p>
      <p className="font-medium">{value}</p>
    </div>
  );
}
