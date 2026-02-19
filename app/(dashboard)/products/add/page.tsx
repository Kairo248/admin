import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddProductForm } from "@/components/products/add-product-form";

export default function AddProductPage() {
  return (
    <div className="w-full max-w-2xl -mx-1 px-1 sm:mx-0 sm:px-0">
      <Card>
        <CardHeader className="pb-4 sm:pb-6">
          <CardTitle className="text-xl sm:text-2xl">Add Product</CardTitle>
          <p className="text-sm text-muted-foreground">
            Add a new product to your salon catalog.
          </p>
        </CardHeader>
        <CardContent>
          <AddProductForm />
        </CardContent>
      </Card>
    </div>
  );
}
