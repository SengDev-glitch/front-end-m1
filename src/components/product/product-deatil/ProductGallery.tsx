import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type Props = { images: string[]; title: string };

export default function ProductGallery({ images, title }: Props) {
  return (
    <div className="flex flex-col items-start gap-4">
      <Link
        href="/product"
        className="group inline-flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:text-primary/70"
      >
        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
        Back to products
      </Link>

      <div className="bg-muted aspect-square w-full overflow-hidden rounded-xl">
        <img
          src={images?.[0]}
          alt={title}
          className="size-full object-cover"
        />
      </div>
    </div>
  );
}