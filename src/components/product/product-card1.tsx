import Link from "next/link";
import Image from "next/image";

import { Price, PriceValue } from "@/components/product/price";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProductRespose } from "@/lib/product-type";
import { getPriceInfo } from "@/lib/price";
import { slugify } from "./slug";

const PLACEHOLDER = "/assets/placeholder.png";

type ProductCardProps = Pick<
  ProductRespose,
  "images" | "title" | "description" | "price" | "discountPercentage" | "category"
>;

function ProductCardComponent({
  images,
  title,
  description,
  price,
  discountPercentage,
  category,
}: ProductCardProps) {
  const imageSrc = images?.[0] || PLACEHOLDER;

  const { discount, hasDiscount, salePrice, originalPrice } = getPriceInfo(
    price,
    discountPercentage,
  );

  return (
    <Link
      href={`/product/${category}/${slugify(title)}`}
      className="block max-w-md transition-opacity hover:opacity-80"
    >
      <Card className="h-full overflow-hidden p-0">
        <CardHeader className="relative block p-0">
          <AspectRatio ratio={1.268115942} className="relative overflow-hidden">
            <Image
              src={imageSrc}
              alt={title}
              fill
              sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </AspectRatio>

          {hasDiscount && (
            <Badge className="absolute left-3 top-3">
              -{Math.round(discount)}%
            </Badge>
          )}
        </CardHeader>

        <CardContent className="flex flex-1 flex-col gap-4 pb-6">
          <CardTitle className="text-xl font-semibold">{title}</CardTitle>
          <CardDescription className="font-medium text-muted-foreground">
            {description}
          </CardDescription>

          <div className="mt-auto">
            <Price onSale={hasDiscount} className="text-lg font-semibold">
              {hasDiscount && (
                <PriceValue price={originalPrice} variant="regular" />
              )}
              <PriceValue price={salePrice} variant="sale" />
            </Price>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export { ProductCardComponent };