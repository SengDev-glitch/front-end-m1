"use client";

import useSWR from "swr";
import CategoryProductComponent, { ProductInf } from "./CategoryProduct";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to load: ${res.status}`);
    return res.json();
  });

export default function CategoryProductListComponent({ slug }: { slug: string }) {
  const { data, error, isLoading } = useSWR<{ products: ProductInf[] }>(
    `${process.env.NEXT_PUBLIC_DUMYAPI_API_URL}/products/category/${encodeURIComponent(slug)}`,
    fetcher,
  );

  if (error) return <div>failed to load</div>;
  if (isLoading) return <div>loading...</div>;
  if (!data?.products.length) return <div>no products found</div>;

  return (
    <section className="container mx-auto p-4">
      <h1 className="mb-8 text-2xl font-semibold capitalize">
        {slug.replace(/-/g, " ")}
      </h1>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map(({ id, title, price, thumbnail, category }) => (
          <CategoryProductComponent
            key={id}
            id={id}
            title={title}
            price={price}
            thumbnail={thumbnail}
            category={category}
          />
        ))}
      </div>
    </section>
  );
}