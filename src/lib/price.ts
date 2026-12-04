export function getPriceInfo(price: number, discountPercentage?: number) {
  const discount = discountPercentage ?? 0;
  const hasDiscount = discount > 0;
  const salePrice = hasDiscount
    ? Number((price * (1 - discount / 100)).toFixed(2))
    : price;

  return { discount, hasDiscount, salePrice, originalPrice: price };
}