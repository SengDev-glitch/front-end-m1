"use client";

import Link from "next/link";
import useSWR from "swr";

import { fetcher } from "@/service/api";
import type { ProductRespose } from "@/lib/product-type";
import { slugify } from "@/components/product/slug";
import LoadingIndicator from "@/components/unstable-network/LoadingIndicator";

type ProductListResponse = {
  products: ProductRespose[];
};

export default function ProductList() {
  const { data, error, isLoading } = useSWR<ProductListResponse>(
    "/products?limit=12",
    fetcher
  );

  if (isLoading) return <LoadingIndicator label="Loading products..." />;
  if (error) return <p className="p-6 text-red-600">Failed to load products</p>;

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
      {data?.products.map((p) => (
        <Link
          key={p.id}
          href={`/product/${p.category}/${slugify(p.title)}`}
          className="block"
        >
          <div className="flex h-full flex-col overflow-hidden rounded-2xl border bg-background transition-opacity hover:opacity-80">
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
        </Link>
      ))}
    </div>
  );
}