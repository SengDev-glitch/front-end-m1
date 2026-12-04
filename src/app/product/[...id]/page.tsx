import ProductDetail from "@/components/product/product-deatil/ProductDetail";
import ProductCategory from "@/components/product/ProductCategory/ProductByCategory";
import { slugify } from "@/components/product/slug";
import { error } from "console";
import { h1 } from "motion/react-client";
import { notFound } from "next/navigation";
import React, { Suspense } from "react";



export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string[] }>;
}) {
  const { id: segement } = await params;

  const lastSegement = segement[segement.length - 1];
  const id = lastSegement.split("-")[0];
  if (segement.length !== 2) notFound();
const [category, slug] = segement; 

 const getAllProuctByID = fetch(
  `${process.env.DUMYAPI_API_URL}/products/category/${category}`,
)
  .then((response) => response.json())
  .then((data) => {
    const product = data.products.find(
      (p: { title: string }) => slugify(p.title) === slug,
    );
    if (!product) notFound();
    return product;
  });

const relatedPromise = getAllProuctByID.then((product) =>
  fetch(
    `${process.env.DUMYAPI_API_URL}/products/category/${product.category}`,
  )
      .then((response) => response.json())
      .then((data) => data.products),
  );

  return (
    <Suspense fallback={<h1>Is Londing...</h1>}>
      <ProductDetail product={getAllProuctByID} />
      <ProductCategory categoryPromise={relatedPromise} categorySlug={category} />
    </Suspense>
  );
}