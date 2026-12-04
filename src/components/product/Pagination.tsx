"use client";

import { use } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  totalPages: Promise<number>;
  currentPage: number;
  category?: string;
  q?: string;
};

export default function Pagination({ totalPages, currentPage, category, q }: Props) {
  const total = use(totalPages);
  if (total <= 1) return null;

  const href = (page: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if(q) params.set("q", q)
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `/product?${qs}` : "/product";
  };


  const start = Math.max(1, Math.min(currentPage - 4, total - 9));
  const end = Math.min(total, start + 9);
  const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  const btn =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-3 text-sm";

  return (
    <nav className="flex items-center justify-center gap-1 p-6">
      {currentPage > 1 ? (
        <Link href={href(currentPage - 1)} className={btn}>
          <ChevronLeft className="size-4" /> Prev
        </Link>
      ) : (
        <span className={cn(btn, "opacity-40")}>
          <ChevronLeft className="size-4" /> Prev
        </span>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          className={cn(
            btn,
            p === currentPage && "bg-primary text-primary-foreground",
          )}
        >
          {p}
        </Link>
      ))}

      {currentPage < total ? (
        <Link href={href(currentPage + 1)} className={btn}>
          Next <ChevronRight className="size-4" />
        </Link>
      ) : (
        <span className={cn(btn, "opacity-40")}>
          Next <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}