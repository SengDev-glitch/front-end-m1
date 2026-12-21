import { columns, Products } from "./columns"
import { DataTable } from "./data-table"

const API_URL = process.env.DUMYAPI_API_URL;

async function getData(): Promise<Products[]> {
  // Fetch data from your API here.
  const res = await fetch (`${API_URL}/products?limit=10000`);

  const product = await res.json();
  if(!res.ok) throw new Error( `Failed to load Products: ${res.status}`);

  console.log(product)


  return product.products
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}