"use client";

import * as React from "react";
import { ArrowLeft, Heart, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = { brand?: string; title: string; rating: number };

export default function ProductHeader({ brand, title, rating }: Props) {
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <div className="flex items-start justify-between gap-4">
 
      <div className="flex flex-col gap-3">
        {brand && (
          <span className="text-muted-foreground text-sm font-medium">{brand}</span>
        )}
        <h2 className="text-foreground text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">
          {title}
        </h2>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "size-4",
                i < Math.floor(rating)
                  ? "fill-orange-400 text-orange-400"
                  : "text-muted-foreground/30",
              )}
            />
          ))}
          <span className="ml-1 text-base font-medium">{rating}</span>
        </div>
      </div>

      <Button
        variant="outline"
        size="icon"
        className="size-10 shrink-0 rounded-full border-border cursor-pointer"
        onClick={() => setIsLiked(!isLiked)}
      >
        <Heart
          className={cn(
            "size-4 transition-colors",
            isLiked && "fill-destructive text-destructive",
          )}
        />
      </Button>
    </div>
  );
}