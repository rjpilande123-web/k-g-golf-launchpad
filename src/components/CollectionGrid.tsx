
import { ReactNode } from "react";
import { Link } from "react-router-dom";

export interface CollectionItem {
  name: string;
  href: string;
  image: string;
}

interface CollectionGridProps {
  collections: CollectionItem[];
  title?: string;
   subtitle?: ReactNode;
  headerTitle?: string;
}

const CollectionGrid = ({
  collections,
  title = "Essentials for Your Game & Style",
  subtitle = "Golf apparels that combine style and performance, keeping you comfortable and ready for every game.",
  headerTitle = "Collections",
}: CollectionGridProps) => {
  return (
    <section
      data-header-title={headerTitle}
      className="w-full px-6 py-16 md:py-24 text-center bg-white"
    >
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Collection Header */}
        <div className="mx-auto max-w-3xl space-y-4">
          <h2 className="text-2xl md:text-3xl tracking-tight">
            {title}
          </h2>

          <p className="mx-auto max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 pt-6">
          {collections.map((collection) => (
            <Link
              key={collection.name}
              to={collection.href}
              className="group block overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden bg-secondary">
                <img
                  src={collection.image}
                  alt={collection.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/25" />
              </div>

              <h3 className="mt-3 text-sm md:text-lg tracking-widest font-extralight capitalize">
                {collection.name}
              </h3>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CollectionGrid;
