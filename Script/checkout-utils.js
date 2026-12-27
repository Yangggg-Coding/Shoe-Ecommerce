export function calculateCartTotals(
  cart,
  products,
  { taxRate = 0.075, discountRate = 0.1, promoApplied = false } = {},
) {
  const itemCount = cart.reduce((total, line) => total + line.quantity, 0);
  const subtotalCents = cart.reduce((total, line) => {
    const product = products.find((item) => item.Id === line.productId);
    return (
      total + (product ? Math.round(product.price * 100) * line.quantity : 0)
    );
  }, 0);
  const discountCents = promoApplied
    ? Math.round(subtotalCents * discountRate)
    : 0;
  const taxableCents = subtotalCents - discountCents;
  const taxCents = Math.round(taxableCents * taxRate);

  return {
    itemCount,
    subtotalCents,
    discountCents,
    taxCents,
    totalCents: taxableCents + taxCents,
  };
}
