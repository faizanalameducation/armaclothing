"use client";

import { Hero } from "@/components/Hero";
import { ProductCard, Product } from "@/components/ProductCard";
import { ComingSoonModal } from "@/components/ComingSoonModal";
import { Search } from "lucide-react";
import { useState, useRef } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

const CATEGORIES = [
  { id: "abaya", name: "Abaya", image: "/assets/elegance with this royal black dress/elegance with this royal black dress.jpg" },
  { id: "hijab", name: "Hijab", image: "/assets/SlideShow/1.jpg" },
  { id: "accessories", name: "Accessories", image: "/assets/SlideShow/2.jpg" },
  { id: "other", name: "Other", image: "/assets/elegance with this royal black dress/2.jpg" },
];

const POPULAR_PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Royal Black Dress",
    title_ar: "فستان أسود ملكي",
    price: 450,
    image_urls: ["/assets/elegance with this royal black dress/elegance with this royal black dress.jpg"],
    rating: 4.8,
    category: "Abaya",
  },
  {
    id: "2",
    title: "Soft Pink Elegance",
    title_ar: "أناقة الوردي الناعم",
    price: 320,
    image_urls: ["/assets/elegant dress in soft pink/elegant dress in soft pink.jpg"],
    rating: 4.9,
    category: "Abaya",
  },
  {
    id: "3",
    title: "Carreau Skirt Set",
    title_ar: "طقم تنورة كاروهات",
    price: 890,
    image_urls: ["/assets/carreau skirt and cashmer jacket/carreau skirt and cashmer jacket.jpg"],
    rating: 5.0,
    category: "Abaya",
  },
  {
    id: "4",
    title: "Dark Grey Denim Dress",
    title_ar: "فستان جينز رمادي غامق",
    price: 550,
    image_urls: ["/assets/Dark grey denim long dress,/Dark grey denim long dress,.jpg"],
    rating: 4.7,
    category: "Abaya",
  },
  {
    id: "5",
    title: "Beige Silk Abaya",
    title_ar: "عباية حرير بيج",
    price: 590,
    image_urls: ["/assets/sophisticated and soft look at the same time/sophisticated and soft look at the same time.jpg"],
    rating: 4.9,
    category: "Abaya",
  },
  {
    id: "6",
    title: "Maroon Velvet Abaya",
    title_ar: "عباية مخمل مارون",
    price: 650,
    image_urls: ["/assets/maroon-velvet-abaya.jpg"],
    rating: 4.7,
    category: "Abaya",
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
  const productSectionRef = useRef<HTMLElement>(null);
  const { language } = useLanguage();
  const t = translations[language];

  // Dynamic Categories based on language
  const CATEGORIES = [
    { id: "abaya", name: t.categories.abaya, image: "/assets/elegance with this royal black dress/elegance with this royal black dress.jpg" },
    { id: "hijab", name: t.categories.hijab, image: "/assets/SlideShow/1.jpg" },
    { id: "accessories", name: t.categories.accessories, image: "/assets/SlideShow/2.jpg" },
    { id: "other", name: t.categories.other, image: "/assets/elegance with this royal black dress/2.jpg" },
  ];

  const filteredProducts = POPULAR_PRODUCTS.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category?.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black pb-24 overflow-x-hidden">

      {/* --- Desktop Wrapper (Max Width) --- */}
      <div className="max-w-7xl mx-auto md:px-6 md:pt-6">

        {/* --- Split Hero Section (Desktop) / Normal Flow (Mobile) --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Left: Hero Image (Span 6) */}
          <div className="md:col-span-6">
            <Hero />
          </div>

          {/* Right: Categories & Offers (Span 6) - Desktop Only Arrangement */}
          <div className="md:col-span-6 flex flex-col gap-6">

            {/* Search Bar (Mobile Only - Hidden on Desktop as it's in Header) */}
            <div className="px-6 -mt-7 relative z-10 md:hidden">
              <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl shadow-black/5 p-4 flex items-center gap-3 border border-white/20">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t.topbar.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent flex-1 outline-none text-gray-700 dark:text-gray-200 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Categories */}
            <section className="mt-10 px-6 md:mt-0 md:px-0">
              <h2 className="text-lg font-bold mb-4 dark:text-white flex items-center gap-2">
                {t.categories.title}
                <div className="h-1 w-1 rounded-full bg-primary" />
              </h2>
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-4 md:gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      if (cat.id === 'abaya') {
                        setSelectedCategory(selectedCategory === 'abaya' ? 'all' : 'abaya');
                        // Small delay to allow state update and render before scrolling
                        setTimeout(() => {
                          productSectionRef.current?.scrollIntoView({ behavior: "smooth" });
                        }, 100);
                      } else {
                        setIsComingSoonOpen(true);
                      }
                    }}
                    className="flex flex-col items-center gap-3 min-w-[72px] group cursor-pointer outline-none"
                  >
                    <div className={`w-[72px] h-[72px] md:w-24 md:h-24 rounded-full overflow-hidden border-2 transition-all p-0.5 shadow-md ${selectedCategory === cat.id ? 'border-primary ring-2 ring-primary/20' :
                      cat.id === 'abaya' ? 'border-transparent group-hover:border-primary' : 'border-transparent group-hover:border-gray-300'
                      }`}>
                      <img src={cat.image} alt={cat.name} className={`w-full h-full object-cover rounded-full ${cat.id !== 'abaya' ? 'grayscale opacity-70' : ''}`} />
                    </div>
                    <span className={`text-xs md:text-sm font-medium transition-colors ${selectedCategory === cat.id ? 'text-primary font-bold' :
                      cat.id === 'abaya' ? 'text-gray-900 dark:text-white group-hover:text-primary' : 'text-gray-500 dark:text-gray-400'
                      }`}>{cat.name}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Desktop Cart Detail (Hidden on Mobile) */}
            <section className="hidden md:block px-6 md:px-0 mt-6">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{t.home.shoppingBag}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  You have {filteredProducts.length > 0 ? t.home.itemsReady : t.home.noItemsReady}
                </p>
                <Link href="/cart" className="text-primary text-sm font-bold hover:underline">
                  {t.home.viewCart} &rarr;
                </Link>
              </div>
            </section>

            {/* Offers Banner */}
            <section className="mt-6 px-6 md:mt-auto md:px-0">
              <div className="bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 md:p-10 flex items-center justify-between border border-gray-200 dark:border-gray-700 relative overflow-hidden shadow-sm h-full">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-gray-300/20 dark:bg-gray-700/20 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <p className="text-gray-500 dark:text-gray-400 font-bold text-xs uppercase tracking-wider mb-1">{t.home.specialOffer}</p>
                  <h3 className="text-xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">{t.home.getOff}</h3>
                  <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">{t.home.useCode} <span className="font-bold text-primary">ARMA20</span></p>
                </div>
                <button className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-transform relative z-10">
                  {t.home.claimNow}
                </button>
              </div>
            </section>
          </div>
        </div>

        {/* Most Popular */}
        <section ref={productSectionRef} className="mt-10 px-6 md:px-0">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h2 className="text-xl font-bold dark:text-white">
                {searchQuery ? t.home.searchResults : selectedCategory !== 'all' ? `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}` : t.home.mostPopular}
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                {filteredProducts.length} {t.home.itemsFound}
              </p>
            </div>
            <span
              onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
              className="text-primary text-sm font-semibold hover:underline cursor-pointer"
            >
              {t.home.seeAll}
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={{
                    ...product,
                    title: language === 'ar' ? (product as any).title_ar || product.title : product.title
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-gray-500">
              {t.home.noProducts}
            </div>
          )}
        </section>

      </div>
      <ComingSoonModal
        isOpen={isComingSoonOpen}
        onClose={() => setIsComingSoonOpen(false)}
      />
    </main>
  );
}
