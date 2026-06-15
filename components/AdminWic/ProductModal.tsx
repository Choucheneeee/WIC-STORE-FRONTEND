"use client";
import { Package, DollarSign, Hash, FileText, CheckCircle, XCircle } from "lucide-react";
import DetailModal, { ModalField } from "./DetailModal";

export interface ProductModalData {
  id: number;
  name: string;
  price: string;
  stock: number;
  image: string | null;
  /** Optional — not returned by current endpoint but kept for extensibility */
  description?: string | null;
}

interface ProductModalProps {
  product: ProductModalData | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  const inStock = product.stock > 0;
  const priceNum = parseFloat(product.price);

  return (
    <DetailModal
      isOpen={!!product}
      onClose={onClose}
      title={product.name}
      subtitle="Product details"
      icon={<Package className="h-5 w-5" />}
    >
      <div className="space-y-5">

        {/* Product image */}
        <div className="w-full h-44 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-300">
              <Package className="h-10 w-10" />
              <span className="text-xs">No image</span>
            </div>
          )}
        </div>

        {/* Status badge */}
        <div className="flex">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          }`}>
            {inStock ? <CheckCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        {/* Description */}
        {product.description && (
          <div className="text-sm text-gray-500 leading-relaxed bg-gray-50 rounded-xl px-4 py-3">
            {product.description}
          </div>
        )}

        {/* Detail fields */}
        <div className="bg-gray-50 rounded-xl divide-y divide-gray-100">
          <div className="px-4 py-3">
            <ModalField label="Price" icon={<DollarSign className="h-4 w-4" />}>
              <span className="text-[#1A4D8C] font-bold text-base">
                {isNaN(priceNum) ? product.price : priceNum.toFixed(2)} TND
              </span>
            </ModalField>
          </div>
          <div className="px-4 py-3">
            <ModalField label="Stock quantity" icon={<Hash className="h-4 w-4" />}>
              <span className={`font-semibold ${inStock ? "text-green-700" : "text-red-600"}`}>
                {product.stock} unit{product.stock !== 1 ? "s" : ""}
              </span>
            </ModalField>
          </div>
          {product.description && (
            <div className="px-4 py-3">
              <ModalField label="Description" icon={<FileText className="h-4 w-4" />}>
                {product.description}
              </ModalField>
            </div>
          )}
          <div className="px-4 py-3">
            <ModalField label="Product ID">
              <span className="font-mono text-gray-400">#{product.id}</span>
            </ModalField>
          </div>
        </div>
      </div>
    </DetailModal>
  );
}
