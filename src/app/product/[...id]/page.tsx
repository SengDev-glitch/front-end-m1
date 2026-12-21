import { Suspense } from "react";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/product/product-deatil/ProductDetail";
import ProductCategory from "@/components/product/ProductCategory/ProductByCategory";
import LoadingIndicator from "@/components/unstable-network/LoadingIndicator";
import { slugify } from "@/components/product/slug";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string[] }>;
}) {
  const { id: segments } = await params;
  if (segments.length !== 2) notFound();

  const [category, slug] = segments;

  const getSingleProduct = fetch(
    `${process.env.DUMYAPI_API_URL}/products/category/${category}`,
  )
    .then((res) => res.json())
    .then((data) => {
      const product = data.products.find(
        (p: { title: string }) => slugify(p.title) === slug,
      );
      if (!product) notFound();
      return product;
    });

  const relatedPromise = getSingleProduct.then((product) =>
    fetch(`${process.env.DUMYAPI_API_URL}/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => data.products),
  );

  return (
    <>
      <Suspense fallback={<LoadingIndicator label="Loading product..." />}>
        <ProductDetail product={getSingleProduct} />
      </Suspense>

      <Suspense fallback={<LoadingIndicator label="Loading related products..." />}>
        <ProductCategory
          categoryPromise={relatedPromise}
          categorySlug={category}
        />
      </Suspense>
    </>
  );
}