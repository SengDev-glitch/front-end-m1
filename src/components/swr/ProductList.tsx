"use client";

import useSWR from "swr";

import { fetcher } from "@/service/api";
import type { ProductRespose } from "@/lib/product-type";

export default function ProductList() {
  const { data, error, isLoading } = useSWR<ProductRespose>(
    "/products?limit=12",
    fetcher
  );

  if (isLoading) return <p className="p-6">Loading...</p>;
  if (error) return <p className="p-6 text-red-600">Failed to load products</p>;

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
      {data?.products.map((p: ProductRespose) => (
        <div
          key={p.id}
          className="flex flex-col overflow-hidden rounded-2xl border bg-background"
        >
          <img
            src={p.thumbnail}
            alt={p.title}
            className="h-56 w-full object-contain"
          />
          <div className="flex flex-1 flex-col gap-2 p-5">
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="line-clamp-3 text-sm text-muted-foreground">
              {p.description}
            </p>
            <p className="mt-auto pt-2 font-semibold text-red-600">
              ${p.price}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}