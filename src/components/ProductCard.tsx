
import { useState } from "react";
import productBackground from "@/assets/images/product-background.png";

export interface CollectionProduct {
  id: string;
  name: string;
  images: string[];
  colors: string[];
}

interface ProductCardProps {
  product: CollectionProduct;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const selectedImage =
    product.images[selectedColorIndex] || product.images[0];

  return (
    <div className="space-y-3">

      {/* Product Image */}
      <div
        className="aspect-[3/4] md:aspect-square overflow-hidden bg-cover bg-center p-4 md:p-6"
        style={{ backgroundImage: `url(${productBackground})` }}
      >
        {selectedImage && (
          <img
            src={selectedImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-contain transition-transform duration-500 hover:scale-105"
          />
        )}
      </div>

      {/* Product Details */}
      <div className="flex justify-between">

        {/* Product Name */}
        <h3 className="text-sm md:text-base font-medium tracking-wide">
          {product.name}
        </h3>

        {/* Color Options */}
        {product.colors.length > 0 && (
          <div className="flex items-center gap-2">
            {product.colors.map((color, index) => (
              <button
                key={`${product.id}-color-${index}`}
                type="button"
                onClick={() => setSelectedColorIndex(index)}
                aria-label={`Select color ${index + 1}`}
                aria-pressed={selectedColorIndex === index}
                className={`w-5 h-5 rounded-full border transition-all ${
                  selectedColorIndex === index
                    ? "ring-1 ring-black ring-offset-2"
                    : "border-gray-300 hover:border-black"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductCard;
