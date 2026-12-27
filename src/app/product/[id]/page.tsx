"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { ColorSwatchPicker } from "@/components/product/ColorSwatchPicker";
import { ProductGallery } from "@/components/product/ProductGallery";
import { QuantityControl } from "@/components/product/QuantityControl";
import { SizeSelector } from "@/components/product/SizeSelector";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { useProducts } from "@/hooks/useProducts";
import type { Product, ProductColor, ProductSize } from "@/types";
import { formatCurrencyExact } from "@/utils/format";

function ProductDetailContent({ product }: { product: Product }) {
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.sizes[1] ?? product.sizes[0] ?? "M"
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0] ?? {
      name: "Samurai Blue",
      hex: "#302b27",
      accentHex: "#bd6f4d",
    }
  );
  const [quantity, setQuantity] = useState(1);
  const outOfStock = product.stock <= 0;

  function handleAddToCart() {
    addItem({
      productId: product.id,
      name: product.name,
      subtitle: product.subtitle,
      price: product.price,
      size: selectedSize,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      accentHex: selectedColor.accentHex,
      garmentType: product.garmentType,
      image: selectedColor.image ?? product.image,
      quantity,
    });
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <ProductGallery
          image={selectedColor.image ?? product.image}
          selectedColor={selectedColor}
          productName={product.name}
        />
      </div>

      {/* Product Detail Sheet Card matching Screenshot 4 */}
      <div className="flex flex-col justify-between rounded-3xl border border-[#dce4f2] bg-[#f7f3ee] p-7 lg:col-span-6">
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge tone="gold">{product.sku}</Badge>
              <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#24211e]">
                {product.name}
              </h1>
              <p className="text-sm text-[#756d65]">{product.subtitle}</p>
            </div>
            <span className="font-mono text-2xl font-extrabold text-[#302b27]">
              {formatCurrencyExact(product.price)}
            </span>
          </div>

          <div>
            <p className="mb-2.5 font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
              Select Size
            </p>
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />
          </div>

          {outOfStock && <p className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700"><span className="h-2 w-2 rounded-full bg-red-600" aria-hidden="true" />Out of stock</p>}

          <p className="text-sm leading-relaxed text-[#756d65]">
            {product.description}
          </p>

          <div>
            <p className="mb-2.5 font-mono text-[11px] font-bold tracking-wider text-[#302b27] uppercase">
              Colorway: {selectedColor.name}
            </p>
            <ColorSwatchPicker
              colors={product.colors}
              selected={selectedColor}
              onSelect={setSelectedColor}
            />
          </div>
        </div>

        <div className="mt-8 space-y-4 border-t border-[#dce4f2] pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#756d65] uppercase">
                Qty
              </span>
              <QuantityControl value={quantity} onChange={setQuantity} />
            </div>

            <div className="text-right">
              <span className="font-mono text-xs text-[#756d65]">Total </span>
              <span className="font-mono text-lg font-extrabold text-[#302b27]">
                {formatCurrencyExact(product.price * quantity)}
              </span>
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            variant="gold"
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="w-full font-bold"
          >
            <ShoppingBag className="h-4 w-4" />
            {outOfStock ? "Out of stock" : "Add to cart"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function DynamicProductPage() {
  const params = useParams<{ id: string }>();
  const { products } = useProducts();

  const product = useMemo(
    () => products.find((p) => p.id === params.id),
    [products, params.id]
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
          Garment not found
        </h1>
        <Link href="/shop" className="mt-4 inline-block">
          <Button>Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      <Link
        href="/shop"
        className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#302b27] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Catalog
      </Link>

      <ProductDetailContent key={product.id} product={product} />
    </div>
  );
}
