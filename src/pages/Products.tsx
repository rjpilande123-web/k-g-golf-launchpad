
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import productsData from "@/data/productlist.json";
import productBackground from "@/assets/images/product-background.png";


const collections = [
  { label: "Arm Sleeves", collection: "Arm Sleeves", href: "/products/arm-sleeves" },
  { label: "Belt", collection: "Belt", href: "/products/belt" },
  { label: "Caps", collection: "Caps", href: "/products/caps" },
  { label: "Club Covers", collection: "CLUB COVERS", href: "/products/club-covers" },
  { label: "E-Series", collection: "E-SERIES", href: "/products/e-series" },
  { label: "EFMSAM", collection: "EFMSAM", href: "/products/efmsam" },
  { label: "EFWSAM", collection: "EFWSAM", href: "/products/efwsam" },
  { label: "F-Series", collection: "F-SERIES", href: "/products/f-series" },
  { label: "Gloves", collection: "Gloves", href: "/products/gloves" },
  { label: "Golf Bags", collection: "Golf Bags", href: "/products/golf-bags" },
  { label: "Kids", collection: "Kids", href: "/products/kids" },
  { label: "Pants", collection: "Pants", href: "/products/pants" },
  { label: "Pouch", collection: "Pouch", href: "/products/pouch" },
  { label: "Shoes", collection: "Shoes", href: "/products/shoes" },
  { label: "Shorts", collection: "Shorts", href: "/products/shorts" },
  { label: "Stand Bags", collection: "Stand Bags", href: "/products/stand-bags" },
  { label: "Umbrella", collection: "Umbrella", href: "/products/umbrella" },
  { label: "Vest", collection: "Vest", href: "/products/vest" },
  { label: "Women Skirts", collection: "WOMEN SKIRT", href: "/products/women-skirts" },
  { label: "Women Shirts", collection: "Women Shirts", href: "/products/women-shirts" },
];

interface Product {
  id: number;
  name: string;
  collection: string;
  images: string[];
}

const productList = (productsData as Product[]).sort(
  (a, b) => Number(b.id) - Number(a.id)
);

const productImages = import.meta.glob(
  "/src/assets/products/**/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

const normalizeCollection = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const collectionsWithoutProductFolders = [
  "CLUB COVERS",
  "EFMSAM",
  "EFWSAM",
];

const getCollectionImage = (collectionName: string): string => {
  const normalizedName = normalizeCollection(collectionName);

  // Collections with images directly inside their collection folders
  if (
    collectionsWithoutProductFolders.some(
      (name) => normalizeCollection(name) === normalizedName
    )
  ) {
    const matchingImages = Object.entries(productImages)
      .filter(([path]) => {
        const normalizedPath = path.toLowerCase();

        const folderPath = `/products/${collectionName.toLowerCase()}/`;

        // Only include numbered image files directly inside the folder
        return (
          normalizedPath.includes(folderPath) &&
          new RegExp(
            `/${collectionName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/\\d+\\.(png|jpg|jpeg|webp)$`,
            "i"
          ).test(path)
        );
      })
      .sort((a, b) => {
        const getNumber = (path: string) =>
          Number(path.match(/\/(\d+)\.(png|jpg|jpeg|webp)$/i)?.[1] || 0);

        return getNumber(b[0]) - getNumber(a[0]);
      });

    return matchingImages[0]?.[1] || "";
  }

  // Collections with named product folders
  const latestProduct = productList
    .filter(
      (product) =>
        normalizeCollection(product.collection) === normalizedName &&
        product.images?.length > 0
    )
    .sort((a, b) => Number(b.id) - Number(a.id))[0];

  if (!latestProduct) return "";

  const imagePath = `/src/assets/products/${latestProduct.collection}/${latestProduct.name}/${latestProduct.images[0]}`;

  return productImages[imagePath] || "";
};

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">

          {/* Page Heading */}
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl md:text-5xl">
              Collections
            </h1>

            <p className="mt-3 text-sm font-body tracking-widest uppercase text-muted-foreground">
              Explore Our Collections
            </p>
          </div>

          {/* Collections Grid */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {collections.map((collection) => {
              const collectionImage = getCollectionImage(collection.collection);

              return (
                <Link
                  key={collection.href}
                  to={collection.href}
                  className="group block"
                >
                  {/* Collection Image */}
                  <div
                    className="aspect-square overflow-hidden bg-cover bg-center p-4 md:p-6"
                    style={{ backgroundImage: `url(${productBackground})` }}
                  >
                    {collectionImage && (
                      <img
                        src={collectionImage}
                        alt={collection.label}
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>

                  {/* Collection Name */}
                  <div className="flex items-center justify-between py-3">
                    <h2 className="text-sm font-body font-medium tracking-wide md:text-base">
                      {collection.label}
                    </h2>

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
