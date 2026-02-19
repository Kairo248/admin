"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateProduct } from "@/app/actions/products";
import { uploadProductImage } from "@/app/actions/upload";
import type { Product } from "@/types/product";
import { Loader2, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  "Hair Care",
  "Skin Care",
  "Nails",
  "Makeup",
  "Tools",
  "Other",
];

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.coerce.number().min(0, "Price must be 0 or more"),
  category: z.string().min(1, "Category is required"),
  is_new: z.boolean(),
  is_on_special: z.boolean(),
  is_on_promotion: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export function EditProductForm({ product }: { product: Product }) {
  const router = useRouter();
  const [imageUrl, setImageUrl] = useState<string | null>(product.image_url);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product.name,
      description: product.description ?? "",
      price: Number(product.price),
      category: product.category,
      is_new: product.is_new,
      is_on_special: product.is_on_special,
      is_on_promotion: product.is_on_promotion,
    },
  });

  const onDrop = async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.set("file", file);
    const result = await uploadProductImage(formData);
    setUploading(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    if (result.url) {
      setImageUrl(result.url);
      toast.success("Image uploaded");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    accept: { "image/*": [".jpeg", ".jpg", ".png", ".webp", ".gif"] },
    disabled: uploading,
  });

  const category = watch("category");
  const isNew = watch("is_new");
  const isOnSpecial = watch("is_on_special");
  const isOnPromotion = watch("is_on_promotion");

  async function onSubmit(values: FormValues) {
    const result = await updateProduct(product.id, {
      ...values,
      image_url: imageUrl ?? undefined,
    });
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success("Product updated");
    router.push("/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
      <div className="space-y-2">
        <Label>Image</Label>
        <div
          {...getRootProps()}
          className={cn(
            "border-2 border-dashed rounded-lg min-h-[140px] sm:min-h-0 p-6 sm:p-8 text-center cursor-pointer transition-colors flex flex-col items-center justify-center",
            isDragActive ? "border-primary bg-primary/5" : "border-input hover:bg-muted/50",
            uploading && "opacity-60 pointer-events-none"
          )}
        >
          <input {...getInputProps()} />
          {uploading ? (
            <Loader2 className="size-10 mx-auto text-muted-foreground animate-spin" />
          ) : imageUrl ? (
            <div className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Uploaded"
                className="max-h-32 mx-auto rounded object-cover"
              />
              <p className="text-sm text-muted-foreground">Click or drop to replace</p>
            </div>
          ) : (
            <>
              <ImageIcon className="size-10 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">
                {isDragActive ? "Drop the image here" : "Drag & drop or click to upload"}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" {...register("name")} placeholder="Product name" />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Optional description"
          rows={3}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="price">Price</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            {...register("price")}
            placeholder="0.00"
          />
          {errors.price && (
            <p className="text-sm text-destructive">{errors.price.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setValue("category", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && (
            <p className="text-sm text-destructive">{errors.category.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <Label>Toggles</Label>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          <div className="flex items-center space-x-3 min-h-11">
            <Switch
              checked={isNew}
              onCheckedChange={(v) => setValue("is_new", v)}
            />
            <Label className="font-normal cursor-pointer">Is New</Label>
          </div>
          <div className="flex items-center space-x-3 min-h-11">
            <Switch
              checked={isOnSpecial}
              onCheckedChange={(v) => setValue("is_on_special", v)}
            />
            <Label className="font-normal cursor-pointer">Is on Special</Label>
          </div>
          <div className="flex items-center space-x-3 min-h-11">
            <Switch
              checked={isOnPromotion}
              onCheckedChange={(v) => setValue("is_on_promotion", v)}
            />
            <Label className="font-normal cursor-pointer">Is on Promotion</Label>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/products")}
          className="min-h-11 sm:min-h-9"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-h-11 w-full sm:w-auto sm:min-h-9"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Saving…
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </div>
    </form>
  );
}
