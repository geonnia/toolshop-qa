import { type Product } from './k02';

export function totalInStock(products: Product[]): number {
    return products.reduce((sum, n) => n.inStock 
    ? sum + n.price
    : sum + 0, 0);
}

export function cheapest(products: Product[]): Product | undefined {
  return products.reduce<Product | undefined>(
    (cheapestSoFar, product) =>
      cheapestSoFar === undefined || product.price < cheapestSoFar.price
        ? product
        : cheapestSoFar,
    undefined,
  );
}