"use client";

import { use, useRef } from "react";
import { useInView } from "motion/react";
import { ProductByCategory } from "@/lib/product-category-type";
import CategoryHeader from "./CategoryHeader";
import CategoryCard from "./CategoryCard";

type Props = {
  categoryPromise: Promise<ProductByCategory[]>;
  categorySlug: string;
};

const ProductCategory = ({ categoryPromise, categorySlug }: Props) => {
  const category = use(categoryPromise);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className="py-12 md:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex flex-col gap-8 h-full">
          <CategoryHeader categorySlug={categorySlug} isInView={isInView} />

          <div className="w-full overflow-x-auto xl:scrollbar-none xl:[-ms-overflow-style:none] xl:[&::-webkit-scrollbar]:hidden">
            <div className="flex gap-6">
              {category.map((item, index) => (
                <CategoryCard
                  key={item.id}
                  item={item}
                  index={index}
                  isInView={isInView}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategory;