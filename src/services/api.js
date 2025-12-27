export async function fetchBooks() {
  const res = await fetch("https://dummyjson.com/products?limit=12");
  const data = await res.json();
  return data.products;
}

export async function fetchBookById(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  return res.json();
}
