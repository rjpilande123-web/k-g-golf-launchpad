import HeroSection from "@/components/HeroSection";
import CategoryGrid, { mainCategories } from "@/components/CategoryGrid";
import { ProductRow } from "@/components/FeaturedProducts";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ImageCarousel from "@/components/ImageCarousel";
import menImage from "@/assets/collections/men.png";
import womenImage from "@/assets/collections/women.png";
import kidsImage from "@/assets/collections/kids.png";
import standBagsImage from "@/assets/collections/stand-bags.png";
import bostonBagsImage from "@/assets/collections/boston-bags.png";
import accessoriesImage from "@/assets/collections/accessories.png";
import { Link } from "react-router-dom";
import VideoSection from "@/components/VideoSection";
import CollectionSection, {CollectionProduct} from "@/components/CollectionSection";
import productList from "@/data/productlist.json";
import CollectionGrid from "@/components/CollectionGrid";
import feature1 from "@/assets/images/feature-1.png";
import feature2 from "@/assets/images/feature-2.png";
import showcaseImage from "@/assets/images/showcase.png";
import kngCalligraphy from "@/assets/images/k&g-calligraphy.png";
import fieldBackground from "@/assets/images/field-background.png";

const collectionList = [
  {
    name: "Men's",
    href: "/products/e-series",
    image: menImage,
  },
  {
    name: "Women's",
    href: "/products/women-shirts",
    image: womenImage,
  },
  {
    name: "Kids",
    href: "/products/kids",
    image: kidsImage,
  },
  {
    name: "Stand Bags",
    href: "/products/stand-bags",
    image: standBagsImage,
  },
  {
    name: "Boston Bags",
    href: "/products/golf-bags",
    image: bostonBagsImage,
  },
  {
    name: "Accessories",
    href: "/products/arm-sleeves",
    image: accessoriesImage,
  },
];

const productImages = import.meta.glob(
  "/src/assets/products/**/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
) as Record<string, string>;

const getProductImages = (
  collectionName: string,
  productName: string,
  images: string[]
): string[] => {
  return images.map((image) => {
    const path = `/src/assets/products/${collectionName}/${productName}/${image}`;

    return productImages[path] || "";
  });
};

const getCollectionProducts = (
  collectionName: string,
  limit: number = 8
): CollectionProduct[] => {
  return productList
    .filter(
      (product) =>
        product.collection.trim().toUpperCase() ===
        collectionName.trim().toUpperCase()
    )
    .sort((a, b) => b.id - a.id)
    .slice(0, limit)
    .map((product) => ({
      id: product.id.toString(),
      name: product.name,
      images: getProductImages(
        product.collection,
        product.name,
        product.images
      ),
      colors: product.colors,
    }));
};

const Index = () => {

  const eSeriesCollectionList = getCollectionProducts("E-SERIES");
  const womenShirtsCollectionList = getCollectionProducts("WOMEN SHIRTS");
  const golfBagsCollectionList = getCollectionProducts("GOLF BAGS");

  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />

        <CollectionGrid
          headerTitle="Collections"
          title="Essentials for Your Game & Style"
          subtitle={
            <>
              Golf apparels that combine style and performance, keeping
              <br className="hidden md:block" />
              you comfortable and ready for every game.
            </>
          }
          collections={collectionList}
        />

        <VideoSection />

        <CollectionSection
          headerTitle="E-Series"
          title="Men"
          subtitle="E-Series 2026"
          products={eSeriesCollectionList}
        />

        {/* Featured Image */}
        <section className="w-full h-[60vh] md:h-[100vh] overflow-hidden bg-white">
          <img
            src={feature2}
            alt="Featured image"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
        </section>

        <CollectionSection
          headerTitle="Women"
          title="Women"
          subtitle="Women's Collection 2026"
          products={womenShirtsCollectionList}
        />

        {/* Showcase Image */}
        <section className="w-full h-[60vh] md:h-[100vh] overflow-hidden bg-white">
          <img
            src={showcaseImage}
            alt="Golf collection showcase"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
        </section>

        <CollectionSection
          headerTitle="Boston Bags"
          title="Golf Bags"
          subtitle="Boston Bags"
          products={golfBagsCollectionList}
        />


        {/* K&G Collection Showcase */}
        <section
          className="relative flex min-h-[700px] w-full flex-col items-center justify-between overflow-hidden bg-cover bg-center bg-no-repeat px-6 py-12 md:min-h-screen md:py-16"
          style={{
            backgroundImage: `url(${fieldBackground})`,
          }}
          aria-label="K&G golf apparel collection"
        >
          {/* K&G Calligraphy */}
          <div className="flex flex-1 w-full items-center justify-center">
            <img
              src={kngCalligraphy}
              alt="K&G"
              loading="lazy"
              className="w-full max-w-3xl object-contain"
            />
          </div>

          {/* CTA Button */}
          <a
            href="/products"
            className="rounded-full border border-white/70 bg-white/70 px-8 py-3 text-sm capitalize tracking-widest text-black backdrop-blur-sm transition-all duration-300 hover:bg-white/95 md:px-10 md:py-4 md:text-lg"
          >
            Discover the Collection
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
