import type { Product } from "./k02";

export type ApiResult =
  | { ok: true; data: Product[] }
  | { ok: false; status: number; message: string };

export function describeResult(result: ApiResult): string {


  if (result.ok) {
    if (result.data.length) {
      if (result.data.length === 1) {
        return `Loaded 1 product`;
      }
      else {
        return `Loaded ${result.data.length} products`;
      }
    }
    else {
      return `No products found`;
    }
  }
  else {
    return `Error ${result.status}: ${result.message}`;
  }

}