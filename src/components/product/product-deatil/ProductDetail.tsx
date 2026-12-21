"use client";

import { use } from "react";
import { ProductDetailType } from "@/lib/product-detail-type";
import { getPriceInfo } from "@/lib/price";
import ProductGallery from "./ProductGallery";
import ProductHeader from "./ProductHeader";
import ProductPrice from "./ProductPrice";
import ProductActions from "./ProductActions";
import { Separator } from "@/components/ui/separator";

export interface ProductOverviewProps {
  product: Promise<ProductDetailType>;
  compact?: boolean;
}

export default function ProductDetail({
  product,
  compact = false,
}: ProductOverviewProps) {
  const data = use(product);
  const { brand, title, rating, description, discountPercentage, images, price } = data;

  const { discount, hasDiscount, salePrice } = getPriceInfo(price, discountPercentage);

  return (
    <section className="w-full bg-background">
      <div
        className={
          compact
            ? "mx-auto max-w-7xl px-6 py-8"
            : "mx-auto max-w-7xl px-4 py-16 lg:px-12 lg:py-24 xl:px-16"
        }
      >
        <div className="grid grid-cols-1 items-start justify-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <ProductGallery images={images} title={title} />
          </div>

          <div className="flex min-w-0 flex-col gap-8 lg:col-span-5 lg:pl-6">
            <div className="flex flex-col gap-5">
              <ProductHeader brand={brand} title={title} rating={rating} />
              <p className="text-muted-foreground text-base leading-relaxed">
                {description}
              </p>
              <ProductPrice
                price={price}
                salePrice={salePrice}
                discount={discount}
                hasDiscount={hasDiscount}
              />
            </div>

            <Separator className="bg-border" />
            <ProductActions salePrice={salePrice} />
            <Separator className="bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}