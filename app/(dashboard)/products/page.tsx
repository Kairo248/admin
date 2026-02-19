import Link from "next/link";
import { getProducts } from "@/app/actions/products";
import { Button } from "@/components/ui/button";
import { ProductsTable } from "@/components/products/products-table";
import { PlusCircle } from "lucide-react";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl sm:text-2xl font-semibold">Inventory</h1>
        <Button asChild className="min-h-11 w-full sm:w-auto sm:min-h-9">
          <Link href="/products/add">
            <PlusCircle className="size-4 mr-2" />
            Add Product
          </Link>
        </Button>
      </div>
      <ProductsTable products={products} />
    </div>
  );
}
