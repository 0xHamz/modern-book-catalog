export default function EmptyState({ keyword }) {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <div className="text-7xl mb-6">📚</div>

      <h3 className="text-xl font-semibold text-gray-800 mb-2">
        Buku tidak ditemukan
      </h3>

      <p className="text-gray-500 max-w-md">
        Kami tidak menemukan buku dengan kata kunci
        <span className="font-medium"> "{keyword}"</span>.
        Coba gunakan kata kunci lain.
      </p>
    </div>
  );
}
