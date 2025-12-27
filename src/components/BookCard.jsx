import { useNavigate } from "react-router-dom";

/* ========================= */
/* ===== SKELETON UI ======= */
/* ========================= */
export function BookCardSkeleton() {
  return (
    <div
      className="
        bg-white rounded-2xl shadow-md
        overflow-hidden
        animate-pulse
      "
    >
      {/* IMAGE */}
      <div className="p-2 flex justify-center items-center bg-gray-100">
        <div className="w-32 h-24 bg-gray-200 rounded-md"></div>
      </div>

      {/* CONTENT */}
      <div className="p-4 space-y-3">
        {/* TITLE */}
        <div className="h-4 w-3/4 bg-gray-200 rounded"></div>

        {/* DESCRIPTION */}
        <div className="h-3 w-full bg-gray-200 rounded"></div>
        <div className="h-3 w-5/6 bg-gray-200 rounded"></div>

        {/* RATING */}
        <div className="h-5 w-16 bg-gray-200 rounded"></div>

        {/* PRICE */}
        <div>
          <div className="h-3 w-24 bg-gray-200 rounded mb-1"></div>
          <div className="h-4 w-28 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}

/* ========================= */
/* ===== BOOK CARD ========= */
/* ========================= */
export default function BookCard({ book }) {
  const navigate = useNavigate();

  const discountedPrice = Math.round(
    book.price - (book.price * book.discountPercentage) / 100
  );

  return (
    <div
      onClick={() => navigate(`/books/${book.id}`)}
      className="
        cursor-pointer
        bg-white rounded-2xl shadow-md
        hover:shadow-xl hover:-translate-y-1
        transition-all duration-300
        overflow-hidden
      "
    >
      {/* Image */}
      <div className="p-2 flex justify-center items-center bg-gray-50">
        <img
          src={book.thumbnail}
          alt={book.title}
          className="w-32 h-24 object-contain border border-gray-300 rounded-md"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h6 className="font-semibold text-sm mb-1 line-clamp-1">
          {book.title}
        </h6>

        <p className="text-xs text-gray-500 mb-3 line-clamp-2">
          {book.description}
        </p>

        {/* Rating */}
        <div className="mb-2">
          <span
            className="
              inline-flex items-center gap-1
              text-xs border border-amber-300
              bg-yellow-50 text-yellow-700
              px-2 rounded
            "
          >
            <i className="bi bi-star-fill text-yellow-500"></i>
            {book.rating}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            {/* Original Price */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 line-through">
                ${book.price}
              </span>

              {/* Discount Percentage */}
              <span className="text-xs font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                -{book.discountPercentage}%
              </span>
            </div>

            {/* Discounted Price */}
            <span className="text-md font-bold text-green-600">
              ${discountedPrice}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
