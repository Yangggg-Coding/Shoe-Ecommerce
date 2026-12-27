export function searchProducts(products, search = "") {
  const query = search.trim().toLowerCase();
  return products.filter((product) =>
    `${product.Name} ${product.Brand} ${product.Category} ${product.Gender}`
      .toLowerCase()
      .includes(query),
  );
}
