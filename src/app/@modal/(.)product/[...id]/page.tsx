import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AlertDialog, AlertDialogContent } from "@/components/ui/alert-dialog";
import ProductDetail from "@/components/product/product-deatil/ProductDetail";
import { slugify } from "@/components/product/slug";
import LoadingIndicator from "@/components/unstable-network/LoadingIndicator";

export default async function ProductDetailPage({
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
    .then((response) => response.json())
    .then((data) => {
      const product = data.products.find(
        (p: { title: string }) => slugify(p.title) === slug,
      );
      if (!product) notFound();
      return product;
    });

  return (
    <AlertDialog open>
      <AlertDialogContent className="max-h-[90vh] w-[95vw] overflow-y-auto overflow-x-hidden p-0 sm:!max-w-5xl">
        <div className="flex justify-end px-6 pt-4">
          {/* ប្រើ <a> មិនមែន <Link> ដើម្បីឱ្យ hard navigation រំលង intercept */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href={`/product/${category}/${slug}`}
            className="text-sm font-medium underline underline-offset-4 hover:opacity-70"
          >
            View full page →
          </a>
        </div>

        <Suspense fallback={<LoadingIndicator label="Loading product..." />}>
          <ProductDetail product={getSingleProduct} compact />
        </Suspense>
      </AlertDialogContent>
    </AlertDialog>
  );
}