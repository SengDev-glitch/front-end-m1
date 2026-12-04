import { Badge } from "@/components/ui/badge";

type Props = {
  price: number;
  salePrice: number;
  discount: number;
  hasDiscount: boolean;
};

export default function ProductPrice({ price, salePrice, discount, hasDiscount }: Props) {
  return (
    <div className="flex items-center gap-4 py-1">
      <span className="text-3xl font-semibold">${salePrice.toFixed(2)}</span>

      {hasDiscount && (
        <>
          <span className="text-muted-foreground text-xl font-semibold line-through opacity-40">
            ${price.toFixed(2)}
          </span>
          <Badge
            variant="secondary"
            className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-none rounded-full px-3 py-0.5 text-sm"
          >
            {Math.round(discount)}% Off
          </Badge>
        </>
      )}
    </div>
  );
}