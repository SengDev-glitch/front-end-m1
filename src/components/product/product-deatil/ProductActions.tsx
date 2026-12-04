"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

type Props = { salePrice: number };

export default function ProductActions({ salePrice }: Props) {
  const [quantity, setQuantity] = React.useState(1);
  const [isInCart, setIsInCart] = React.useState(false);

  const handleCartToggle = () => {
    toast.success(isInCart ? "product removed from cart" : "product added to cart");
    setIsInCart(!isInCart);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-4">
        <div className="border-border bg-background flex h-12 items-center overflow-hidden rounded-full border shadow-xs">
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-muted h-full shrink-0 rounded-none px-4 cursor-pointer"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Minus className="size-4" />
          </Button>
          <div className="border-border flex h-full min-w-14 items-center justify-center border-x text-sm font-medium">
            {quantity.toString().padStart(2, "0")}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-muted h-full shrink-0 rounded-none px-4 cursor-pointer"
            onClick={() => setQuantity(quantity + 1)}
          >
            <Plus className="size-4" />
          </Button>
        </div>

        <Button
          variant="outline"
          className="border-border hover:bg-muted/50 flex-1 rounded-full h-12 font-medium cursor-pointer dark:bg-background shadow-xs"
          size="lg"
          onClick={handleCartToggle}
        >
          {isInCart ? "Remove from cart" : "Add to cart"}
        </Button>
      </div>

      <Button
        className="w-full rounded-full h-12 font-medium cursor-pointer hover:bg-primary/80"
        size="lg"
      >
        Buy at ${(salePrice * quantity).toFixed(2)}
      </Button>
    </div>
  );
}