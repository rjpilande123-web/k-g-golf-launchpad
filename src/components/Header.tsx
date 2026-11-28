
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Search, X, ChevronRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import productsData from "@/data/products.json";
import logo from "@/assets/logo/kng.svg";
import logoDark from "@/assets/logo/kng-black.svg";

const menuItems = [
  { label: "E-Series", href: "/products/e-series" },
  { label: "EFMSAM", href: "/products/efmsam" },
  { label: "F-Series", href: "/products/f-series" },
  { label: "EFWSAM", href: "/products/efwsam" },
  { label: "Womans", href: "/products/women-shirts" },
  { label: "Womans Skirt", href: "/products/women-skirts" },
  { label: "Pants", href: "/products/pants" },
  { label: "Shorts", href: "/products/shorts" },
  { label: "Vest", href: "/products/vest" },
  { label: "Kids", href: "/products/kids" },
  { label: "Arm Sleeves", href: "/products/arm-sleeves" },
  { label: "Belt", href: "/products/belt" },
  { label: "Caps", href: "/products/caps" },
  { label: "Club Covers", href: "/products/club-covers" },
  { label: "Gloves", href: "/products/gloves" },
  { label: "Boston Bags", href: "/products/golf-bags" },
  { label: "Pouch", href: "/products/pouch" },
  { label: "Shoes", href: "/products/shoes" },
  { label: "Stand Bags", href: "/products/stand-bags" },
  { label: "Umbrella", href: "/products/umbrella" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const imageModules = import.meta.glob(
  "@/assets/images/products/*",
  { eager: true, import: "default" }
) as Record<string, string>;

const imageMap: Record<string, string> = {};

Object.entries(imageModules).forEach(([path, url]) => {
  const filename = path.split("/").pop() as string;
  imageMap[filename] = url;
});

const MenuList = ({ onClose }: { onClose: () => void }) => (
  <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain py-4">
    <ul>
      {menuItems.map((item) => (
        <li key={item.label} className="border-b border-border px-4">
          <Link
            to={item.href}
            className="flex items-center justify-between py-4 text-sm font-body tracking-widest uppercase hover:text-muted-foreground transition-colors"
            onClick={onClose}
          >
            {item.label}
            <ChevronRight size={16} className="text-muted-foreground" />
          </Link>
        </li>
      ))}
    </ul>
  </nav>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionTitle, setActiveSectionTitle] = useState<string | null>(
    null
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const isMobile = useIsMobile();

  const isHomePage = location.pathname === "/";
  const useTransparentHeader = isHomePage && !isScrolled;

  // Select the logo based on the header background.
  const activeLogo = useTransparentHeader ? logo : logoDark;

  const headerTextColor = useTransparentHeader
    ? "text-white"
    : "text-gray-900";

  // Change the header appearance based on the scroll position.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Detect active homepage sections with a header title.
  useEffect(() => {
    if (!isHomePage) {
      setActiveSectionTitle(null);
      return;
    }

    const sections = document.querySelectorAll<HTMLElement>(
      "[data-header-title]"
    );

    const updateActiveSection = () => {
      // Always show the default logo at the top of the homepage.
      if (window.scrollY <= 20) {
        setActiveSectionTitle(null);
        return;
      }

      const viewportCenter = window.innerHeight * 0.5;

      // Find the titled section currently covering the viewport center.
      const activeSection = Array.from(sections)
        .filter((section) => {
          const rect = section.getBoundingClientRect();

          return (
            rect.top <= viewportCenter &&
            rect.bottom >= viewportCenter
          );
        })
        .sort((a, b) => {
          const rectA = a.getBoundingClientRect();
          const rectB = b.getBoundingClientRect();

          return (
            Math.abs(rectA.top - viewportCenter) -
            Math.abs(rectB.top - viewportCenter)
          );
        })[0];

      // Restore the logo when no titled section is active.
      setActiveSectionTitle(
        activeSection?.getAttribute("data-header-title") || null
      );
    };

    const observer = new IntersectionObserver(
      updateActiveSection,
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    // Set the initial state.
    updateActiveSection();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [isHomePage]);

  // Focus the search input when the search overlay opens.
  useEffect(() => {
    if (searchOpen) {
      const timeoutId = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);

      return () => window.clearTimeout(timeoutId);
    } else {
      setQuery("");
    }
  }, [searchOpen]);

  // Search products by name, category, or subcategory.
  const searchResults =
    query.trim().length > 1
      ? (productsData as any[])
          .filter(
            (p) =>
              p.name.toLowerCase().includes(query.toLowerCase()) ||
              p.category.toLowerCase().includes(query.toLowerCase()) ||
              p.subcategory?.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 8)
      : [];

  // Prevent body scrolling when the mobile menu is open.
  useEffect(() => {
    if (menuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, isMobile]);

  // Close overlays when navigating to another page.
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Keep the scroll state accurate when changing routes.
  useEffect(() => {
    if (!isHomePage) {
      setIsScrolled(true);
      setActiveSectionTitle(null);
    } else {
      setIsScrolled(window.scrollY > 20);
    }
  }, [isHomePage, location.pathname]);

  return (
    <>
      {/* Transparent header at homepage top; white header otherwise */}
      <header
        className={`left-0 top-0 w-full z-[95] transition-colors duration-200 py-2 ${
          useTransparentHeader
            ? "absolute bg-[linear-gradient(to_bottom,rgba(0,0,0,0.80)_0%,rgba(0,0,0,0.55)_25%,rgba(0,0,0,0.25)_60%,rgba(0,0,0,0.08)_82%,transparent_100%)]"
            : "fixed bg-white shadow-sm"
        }`}
      >
        <div className="flex items-center justify-between p-6">
          {/* Desktop and mobile menu */}
          <div className="flex items-center">
            {!isMobile ? (
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    className={`flex items-center transition-colors ${headerTextColor}`}
                    aria-label="Open menu"
                  >
                    <Menu size={22} />
                  </button>
                </SheetTrigger>

                <SheetContent
                  side="left"
                  className="z-[110] w-[400px] p-0 pt-6 bg-background flex flex-col h-full overflow-hidden"
                >
                  <div className="px-6 pb-4">
                    <Link to="/" onClick={() => setMenuOpen(false)}>
                      <img
                        src={logoDark}
                        alt="K&G"
                        className="h-10 w-auto object-cover"
                      />
                    </Link>
                  </div>

                  <div className="w-full border-b" />

                  <MenuList onClose={() => setMenuOpen(false)} />
                </SheetContent>
              </Sheet>
            ) : (
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className={`flex items-center transition-colors ${headerTextColor}`}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            )}
          </div>

          {/* Centered logo / active section title */}
          <Link
            to="/"
            className="flex items-center justify-center absolute left-1/2 -translate-x-1/2 max-w-[60%] transition-all duration-300"
          >
            {isHomePage && activeSectionTitle ? (
              <span
                key={activeSectionTitle}
                className={`font-heading text-sm md:text-lg font-semibold tracking-widest uppercase text-center transition-all duration-300 ${headerTextColor}`}
              >
                {activeSectionTitle}
              </span>
            ) : (
              <img
                src={activeLogo}
                alt="K&G"
                className="h-20 w-20 object-contain transition-opacity duration-200"
              />
            )}
          </Link>

          {/* Search button */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={`flex items-center transition-colors ${headerTextColor}`}
              aria-label="Search"
            >
              <Search size={22} />
            </button>
          </div>
        </div>
      </header>

      {isMobile && menuOpen && (
        <div className="fixed inset-0 z-[110] bg-background animate-fade-in flex flex-col overflow-hidden">
          <div className="flex h-[90px] shrink-0 items-center justify-between border-b px-6">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <img
                src={logoDark}
                alt="K&G"
                className="h-16 md:h-24 w-auto object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center p-2 text-foreground transition-colors hover:text-muted-foreground"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <MenuList onClose={() => setMenuOpen(false)} />
        </div>
      )}

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-foreground/60 animate-fade-in"
            onClick={() => setSearchOpen(false)}
          />

          {/* Search panel */}
          <div className="absolute top-0 left-0 w-full bg-background shadow-lg animate-fade-in">
            <div className="max-w-[800px] mx-auto px-6 py-8">
              <div className="flex items-center gap-4 border-b border-border pb-4">
                <Search
                  size={20}
                  className="text-muted-foreground shrink-0"
                />

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-lg font-body outline-none placeholder:text-muted-foreground"
                />

                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Search results */}
              {query.trim().length > 1 && (
                <div className="mt-4 max-h-[60vh] overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <p className="text-center text-muted-foreground font-body py-8 text-sm">
                      No products found for "{query}"
                    </p>
                  ) : (
                    <ul className="divide-y divide-border">
                      {searchResults.map((product: any) => (
                        <li key={product.id}>
                          <Link
                            to={`/products/${product.id}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-4 py-4 hover:bg-secondary/50 px-2 transition-colors"
                          >
                            <img
                              src={imageMap[product.images[0]]}
                              alt={product.name}
                              className="w-14 h-14 object-cover bg-secondary"
                            />

                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-body font-medium truncate">
                                {product.name}
                              </p>

                              <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                                {product.category}
                              </p>
                            </div>

                            <p className="text-sm font-body shrink-0">
                              ₱{product.price}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
