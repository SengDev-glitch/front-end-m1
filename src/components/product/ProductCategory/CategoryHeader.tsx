"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

type Props = { categorySlug: string; isInView: boolean };

export default function CategoryHeader({ categorySlug, isInView }: Props) {
  return (
    <div className="flex items-center justify-between w-full">
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="text-2xl font-semibold text-foreground"
      >
        Browse by category
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        <Link
          href={`/product?category=${categorySlug}`}
          className="group flex items-center gap-1.5 text-sm font-medium text-foreground hover:opacity-80 transition-all"
        >
          See all
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </div>
  );
}