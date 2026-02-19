"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { deleteProduct } from "@/app/actions/products";
import type { Product } from "@/types/product";
import { toast } from "sonner";

export function ProductsTable({ products }: { products: Product[] }) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string, name: string) {
    setDeletingId(id);
    const result = await deleteProduct(id);
    setDeletingId(null);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success(`"${name}" deleted`);
  }

  if (products.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 sm:p-12 text-center text-muted-foreground text-sm sm:text-base">
        No products yet.{" "}
        <Link href="/products/add" className="text-primary underline">
          Add your first product
        </Link>
        .
      </div>
    );
  }

  return (
    <>
      {/* Mobile: card list */}
      <div className="md:hidden space-y-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="rounded-lg border bg-card p-3 flex items-center gap-3"
          >
            {p.image_url ? (
              <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-muted">
                <Image
                  src={p.image_url}
                  alt={p.name}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
            ) : (
              <div className="flex size-14 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs">
                No img
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="font-medium truncate text-sm">{p.name}</p>
              <p className="text-xs text-muted-foreground">{p.category}</p>
              <p className="text-sm font-medium mt-0.5">
                R {Number(p.price).toFixed(2)}
              </p>
              <div className="flex flex-wrap gap-1 mt-1">
                {p.is_new && (
                  <Badge variant="secondary" className="text-[10px] px-1.5">
                    New
                  </Badge>
                )}
                {p.is_on_special && (
                  <Badge className="text-[10px] px-1.5">Special</Badge>
                )}
              </div>
            </div>
            <div className="flex shrink-0 gap-1">
              <Button variant="outline" size="icon" className="size-10" asChild>
                <Link href={`/products/edit/${p.id}`} title="Edit">
                  <Pencil className="size-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-10 text-destructive hover:text-destructive"
                disabled={deletingId === p.id}
                onClick={() => handleDelete(p.id, p.name)}
                title="Delete"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden md:block rounded-lg border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.id}>
                <TableCell>
                  {p.image_url ? (
                    <div className="relative size-12 overflow-hidden rounded-md bg-muted">
                      <Image
                        src={p.image_url}
                        alt={p.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                  ) : (
                    <div className="flex size-12 items-center justify-center rounded-md bg-muted text-muted-foreground text-xs">
                      No img
                    </div>
                  )}
                </TableCell>
                <TableCell className="font-medium">{p.name}</TableCell>
                <TableCell>{p.category}</TableCell>
                <TableCell className="text-right">
                  R {Number(p.price).toFixed(2)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {p.is_new && <Badge variant="secondary">New</Badge>}
                    {p.is_on_special && <Badge>Special</Badge>}
                    {p.is_on_promotion && (
                      <Badge variant="outline">Promotion</Badge>
                    )}
                    {!p.is_new && !p.is_on_special && !p.is_on_promotion && (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/products/edit/${p.id}`}>
                          <Pencil className="size-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        disabled={deletingId === p.id}
                        onSelect={() => handleDelete(p.id, p.name)}
                      >
                        <Trash2 className="size-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
