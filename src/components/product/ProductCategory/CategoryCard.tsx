"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { slugify } from "@/components/product/slug";
import { ProductByCategory } from "@/lib/product-category-type";

type Props = { item: ProductByCategory; index: number; isInView: boolean };

export default function CategoryCard({ item, index, isInView }: Props) {
  const src = item.thumbnail ?? item.images?.[0] ?? "/assets/placeholder.png";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{
        duration: 0.6,
        delay: 0.1 + index * 0.1,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className="shrink-0 max-w-67.5 w-full"
    >
      <Link
        href={`/product/${item.category}/${slugify(item.title)}`}
        className="group flex items-center overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/20"
      >
        <div className="w-26 h-23 shrink-0 relative border-r border-border overflow-hidden">
          <Image
            src={src}
            alt={item.title}
            fill
            sizes="104px"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="flex-1 p-6">
          <p className="text-base font-medium text-foreground">{item.title}</p>
          <p className="text-sm text-muted-foreground">${item.price}</p>
        </div>
      </Link>
    </motion.div>
  );
}