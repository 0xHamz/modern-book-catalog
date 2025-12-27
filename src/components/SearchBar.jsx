export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Cari judul buku..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        w-full max-w-sm mx-auto
        px-3 py-1.5
        border border-gray-300 rounded-md
        focus:outline-none focus:ring-1 focus:ring-blue-400
        text-sm
        placeholder-gray-400
        transition
      "
    />
  );
}
