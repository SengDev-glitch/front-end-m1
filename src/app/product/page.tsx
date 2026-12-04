import SearchBox from "@/components/layout/SearchBox";
import Pagination from "@/components/product/Pagination";
import ProductListComponent from "@/components/product/ProductListComponent";
import { AppSidebar } from "@/components/product/ProductSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ProductRespose } from "@/lib/product-type";

import React, { Suspense } from "react";

const LIMIT = 12;
const API_URL = process.env.DUMYAPI_API_URL;

type SearchParams = Promise<{
  category?: string;
  page?: string;
  q?: string;
}>;

type ProductsApiResponse = {
  products: ProductRespose[];
  total: number;
};

async function getAllProduct(
  category?: string,
  currentPage = 1,
  q?: string,
): Promise<ProductsApiResponse> {
  const skip = (currentPage - 1) * LIMIT;

  const path = q
    ? `/products/search?q=${encodeURIComponent(q)}&`
    : category
      ? `/products/category/${encodeURIComponent(category)}?`
      : `/products?`;

  const res = await fetch(`${API_URL}${path}limit=${LIMIT}&skip=${skip}`);
  if (!res.ok) throw new Error(`Failed to load products: ${res.status}`);
  return res.json();
}

export default function ProductPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <SidebarProvider
      className="p-5 bg-muted"
      style={{ "--sidebar-width": "300px" } as React.CSSProperties}
    >
      <Suspense fallback={<div className="w-75 p-4">Loading...</div>}>
        <AppSidebar />
      </Suspense>

      <div className="flex flex-1 flex-col gap-4">
        <header className="flex h-14 shrink-0 items-center gap-2 rounded-xl bg-background px-4 shadow-sm">
          <SidebarTrigger className="cursor-pointer" />
          <Suspense fallback={null}>
            <SearchBox />
          </Suspense>
        </header>

        <main className="flex-1 rounded-xl bg-background">
          <Suspense fallback={<p className="p-4">Loading...</p>}>
            <ProductContent searchParams={searchParams} />
          </Suspense>
        </main>
      </div>
    </SidebarProvider>
  );
}

async function ProductContent({ searchParams }: { searchParams: SearchParams }) {
  const { category, page, q } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  // ទាញតែ totalPages ពី server (សម្រាប់ Pagination)
  const totalPages = getAllProduct(category, currentPage, q).then((d) =>
    Math.ceil(d.total / LIMIT),
  );

  return (
    <>
      <ProductListComponent category={category} page={currentPage} q={q} />
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        category={category}
        q={q}
      />
    </>
  );
}