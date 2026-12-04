"use client";

import useSWR from "swr";
import { ProductCardComponent } from "./product-card1";
import { ProductRespose } from "@/lib/product-type";

const LIMIT = 12;

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ProductListComponent({
  category,
  page,
  q,
}: {
  category?: string;
  page: number;
  q?: string;
}) {
  const skip = (page - 1) * LIMIT;

  const path = q
    ? `/products/search?q=${encodeURIComponent(q)}&`
    : category
      ? `/products/category/${category}?`
      : `/products?`;

 const { data, error, isLoading } = useSWR(
  `${process.env.NEXT_PUBLIC_DUMYAPI_API_URL}${path}limit=${LIMIT}&skip=${skip}`,
  fetcher,
  );

  if (error) return <div>failed to load</div>;
  if (isLoading) return <div>loading...</div>;

  return (
    <section className="container mx-auto grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {data.products.map(
        ({ id, images, title, description, price, discountPercentage, category }: ProductRespose) => (
          <ProductCardComponent
            key={id}
            images={images}
            title={title}
            description={description}
            price={price}
            discountPercentage={discountPercentage}
            category={category}
          />
        ),
      )}
    </section>
  );
}