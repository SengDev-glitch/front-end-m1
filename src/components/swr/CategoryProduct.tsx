// "use client";

// import Link from "next/link";
// import useSWR from "swr";
// import { slugify } from "@/components/product/slug";

// interface CategoryProduct {
//   id: number;
//   title: string;
//   price: number;
//   thumbnail: string;
//   category: string;
// }

// interface Props {
//   slug: string;
// }

// const fetcher = async (url: string) => {
//   const res = await fetch(url);

//   if (!res.ok) {
//     throw new Error(`Failed to load: ${res.status}`);
//   }

//   return res.json();
// };

// export default function CategoryProducts({ slug }: Props) {
//   const { data, error, isLoading } = useSWR<CategoryProduct[]>(
//     `/api/products/category/${encodeURIComponent(slug)}`,
//     fetcher
//   );

//   if (isLoading) {
//     return <div className="text-center py-12">Loading products...</div>;
//   }

//   if (error) {
//     return <div className="text-center py-12">Failed to load products</div>;
//   }

//   if (!data || data.length === 0) {
//     return <div className="text-center py-12">No products found</div>;
//   }

//   return (
//     <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-12">

//       <h1 className="text-2xl font-semibold capitalize mb-8">
//         {slug.replace(/-/g, " ")}
//       </h1>

//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

//         {data.map((p) => (
//           <Link
//             key={p.id}
//             href={`/product/${p.category}/${slugify(p.title)}`}
//             className="rounded-xl border border-border overflow-hidden"
//           >
//             <img
//               src={p.thumbnail}
//               alt={p.title}
//               className="w-full aspect-square object-cover"
//             />

//             <div className="p-4">
//               <p className="font-medium">{p.title}</p>

//               <p className="text-sm text-muted-foreground">
//                 ${p.price}
//               </p>
//             </div>
//           </Link>
//         ))}

//       </div>
//     </section>
//   );
// }
import Link from "next/link";
import Image from "next/image";
import { slugify } from "@/components/product/slug";

export interface ProductInf {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
}

export default function CategoryProductComponent({
  title,
  price,
  thumbnail,
  category,
}: ProductInf) {
  return (
    <Link
      href={`/product/${category}/${slugify(title)}`}
      className="overflow-hidden rounded-xl border border-border"
    >
      <div className="relative aspect-square">
        <Image
          src={thumbnail}
          alt={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">${price}</p>
      </div>
    </Link>
  );
}