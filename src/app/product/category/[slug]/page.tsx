// import CategoryProducts from "@/components/swr/CategoryProduct";


// export default async function CategoryPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;

//   return <CategoryProducts slug={slug} />;
// }
import CategoryProductListComponent from "@/components/swr/CategoryProductListComponent";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryProductListComponent slug={slug} />;
}