
import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import productsData from "@/data/productlist.json";
import ProductCard from "@/components/ProductCard";

interface Product {
  id: number;
  name: string;
  collection: string;
  images: string[];
  colors?: string[];
}

const productList = productsData as Product[];

const productImages = import.meta.glob(
  "/src/assets/products/**/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

const collectionsWithoutProductFolders = [
  "CLUB COVERS",
  "EFMSAM",
  "EFWSAM",
];

const collectionMap: Record<string, string> = {
  "arm-sleeves": "Arm Sleeves",
  belt: "Belt",
  caps: "Caps",
  "club-covers": "CLUB COVERS",
  "e-series": "E-SERIES",
  efmsam: "EFMSAM",
  efwsam: "EFWSAM",
  "f-series": "F-SERIES",
  gloves: "Gloves",
  "golf-bags": "Golf Bags",
  kids: "Kids",
  pants: "Pants",
  pouch: "Pouch",
  shoes: "Shoes",
  shorts: "Shorts",
  "stand-bags": "Stand Bags",
  umbrella: "Umbrella",
  vest: "Vest",
  "women-skirts": "WOMEN SKIRT",
  "women-shirts": "Women Shirts",
};

const normalizeCollection = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, "");

const getProductImage = (
  product: Product,
  imageName: string
): string => {
  const hasNoProductFolder = collectionsWithoutProductFolders.some(
    (collection) =>
      normalizeCollection(collection) ===
      normalizeCollection(product.collection)
  );

  const imagePath = hasNoProductFolder
    ? `/src/assets/products/${product.collection}/${imageName}`
    : `/src/assets/products/${product.collection}/${product.name}/${imageName}`;

  return productImages[imagePath] || "";
};

const CollectionProducts = () => {
  const { collections: collectionSlug } = useParams<{ collections: string }>();

  const selectedCollection = collectionSlug
    ? collectionMap[collectionSlug.toLowerCase()]
    : undefined;

  const products = selectedCollection
    ? productList.filter(
        (product) =>
          normalizeCollection(product.collection) ===
          normalizeCollection(selectedCollection)
      )
    : [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-[1400px] px-6 py-16 md:py-10">

          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm font-body">
              <li>
                <Link
                  to="/products"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Collections
                </Link>
              </li>

              <li className="text-muted-foreground">/</li>

              <li className="font-medium text-foreground">
                {selectedCollection || "Collection Not Found"}
              </li>
            </ol>
          </nav>

          {/* Collection Heading */}
          <div className="mb-12 text-center">
            <h1 className="font-heading text-4xl md:text-5xl">
              {selectedCollection || "Collection Not Found"}
            </h1>

            <p className="mt-3 text-sm font-body tracking-widest uppercase text-muted-foreground">
              Explore Our Collection
            </p>
          </div>

          
          
          {/* Products Grid */}
          {products.length > 0 ? (
            <div
              className={
                products.length <= 3
                  ? "flex flex-wrap justify-center gap-4 md:gap-6"
                  : "grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
              }
            >
              {products.map((product) => {
                const images = (product.images || [])
                  .map((imageName) => getProductImage(product, imageName))
                  .filter(Boolean);

                return (
                  <div
                    key={product.id}
                    className={
                      products.length <= 3
                        ? "w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] lg:max-w-[420px] lg:flex-none"
                        : "min-w-0"
                    }
                  >
                    <ProductCard
                      product={{
                        id: product.id.toString(),
                        name: product.name,
                        images,
                        colors: product.colors || [],
                      }}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="text-muted-foreground">
                {selectedCollection
                  ? "No products found in this collection."
                  : "Please select a valid collection."}
              </p>

              <Link
                to="/products"
                className="mt-6 inline-block text-sm underline underline-offset-4"
              >
                Browse Collections
              </Link>
            </div>
          )}



        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CollectionProducts;
