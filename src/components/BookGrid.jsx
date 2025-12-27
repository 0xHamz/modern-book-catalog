import BookCard, { BookCardSkeleton } from "./BookCard";

export default function BookGrid({ books, loading }) {
  // SKELETON SAAT LOADING
  if (loading) {
    return (
      <div
        className="
          grid gap-8
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-3
          xl:grid-cols-4
          px-3
        "
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // DATA ADA
  return (
    <div
      className="
        grid gap-8
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-3
        xl:grid-cols-4
        px-3
      "
    >
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
