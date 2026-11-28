import ProductCard, {CollectionProduct} from "@/components/ProductCard";

interface CollectionSectionProps {
  title: string;
  subtitle: string;
  products: CollectionProduct[];
  headerTitle?: string;
}

const CollectionSection = ({
  title,
  subtitle,
  products,
  headerTitle,
}: CollectionSectionProps) => {
  const displayedProducts = products.slice(0, 8);

  return (
    <section data-header-title={headerTitle || title} className="w-full bg-white px-6 py-16 md:py-24">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Collection Header */}
        <div className="space-y-3 text-center">
          <h2 className="text-base md:text-lg tracking-tight">
            {title}
          </h2>

          <p className="text-2xl md:text-3xl">
            {subtitle}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {displayedProducts.map((product, index) => (
            <div
              key={product.id}
              className={index >= 6 ? "hidden md:block" : ""}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


export default CollectionSection;
