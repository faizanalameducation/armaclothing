"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Star, Upload, ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { generateWhatsAppLink, ARMA_PHONE_NUMBER } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

// Mock data (in real app, fetch from DB)
const PRODUCTS: any = {
    "1": {
        id: "1",
        title: "Royal Black Dress",
        price: 450,
        description: "Elegant black abaya with premium fabric, perfect for daily wear and special occasions. Features intricate embroidery and a comfortable loose fit.",
        image_urls: [
            "/assets/elegance with this royal black dress/elegance with this royal black dress.jpg",
            "/assets/elegance with this royal black dress/2.jpg",
            "/assets/elegance with this royal black dress/3.jpg",
            "/assets/elegance with this royal black dress/4.jpg",
            "/assets/elegance with this royal black dress/5.jpg"
        ],
        rating: 4.8,
        title_ar: "فستان أسود ملكي",
        description_ar: "عباية سوداء أنيقة بقماش فاخر، مثالية للاستخدام اليومي والمناسبات الخاصة. تتميز بتطريز دقيق وقصة واسعة مريحة.",
    },
    "2": {
        id: "2",
        title: "Soft Pink Elegance",
        price: 320,
        description: "Premium silk hijab in a versatile beige shade. Soft, breathable, and easy to style for any occasion.",
        image_urls: [
            "/assets/elegant dress in soft pink/elegant dress in soft pink.jpg",
            "/assets/elegant dress in soft pink/2.jpg",
            "/assets/elegant dress in soft pink/3.jpg",
            "/assets/elegant dress in soft pink/4.jpg"
        ],
        rating: 4.9,
        title_ar: "أناقة الوردي الناعم",
        description_ar: "حجاب حريري فاخر بلون بيج متعدد الاستخدامات. ناعم، مسامي، وسهل التنسيق لأي مناسبة.",
    },
    "3": {
        id: "3",
        title: "Carreau Skirt Set",
        price: 890,
        description: "Luxurious kaftan with gold embroidery. Perfect for weddings and Eid celebrations.",
        image_urls: [
            "/assets/carreau skirt and cashmer jacket/carreau skirt and cashmer jacket.jpg",
            "/assets/carreau skirt and cashmer jacket/2.jpg",
            "/assets/carreau skirt and cashmer jacket/3.jpg",
            "/assets/carreau skirt and cashmer jacket/4.jpg",
            "/assets/carreau skirt and cashmer jacket/5.jpg"
        ],
        rating: 5.0,
        title_ar: "طقم تنورة كاروهات",
        description_ar: "قفطان فاخر بتطريز ذهبي. مثالي لحفلات الزفاف واحتفالات العيد.",
    },
    "4": {
        id: "4",
        title: "Dark Grey Denim Dress",
        price: 550,
        description: "Minimalist gold plated necklace to complement your modest outfit.",
        image_urls: [
            "/assets/Dark grey denim long dress,/Dark grey denim long dress,.jpg",
            "/assets/Dark grey denim long dress,/2.jpg",
            "/assets/Dark grey denim long dress,/3.jpg"
        ],
        rating: 4.7,
        title_ar: "فستان جينز رمادي غامق",
        description_ar: "قلادة مطلية بالذهب بتصميم بسيط لتكمل إطلالتك المحتشمة.",
    },
};

export default function ProductDetails() {
    const params = useParams();
    const id = params.id as string;
    const product = PRODUCTS[id] || PRODUCTS["1"]; // Fallback for demo
    const { addToCart } = useCart();
    const { language } = useLanguage();
    const t = translations[language];

    const displayTitle = language === 'ar' ? product.title_ar || product.title : product.title;
    const displayDescription = language === 'ar' ? product.description_ar || product.description : product.description;

    const [selectedSize, setSelectedSize] = useState("M");
    const [sizeImage, setSizeImage] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSizeImage(e.target.files[0]);
        }
    };

    const handleCheckout = async () => {
        setIsUploading(true);
        let imageUrl = "";

        if (sizeImage) {
            try {
                const filename = `${Date.now()}-${sizeImage.name}`;
                const { data, error } = await supabase.storage
                    .from("size_uploads")
                    .upload(filename, sizeImage);

                if (error) throw error;

                const { data: publicUrlData } = supabase.storage
                    .from("size_uploads")
                    .getPublicUrl(filename);

                imageUrl = publicUrlData.publicUrl;
            } catch (error) {
                console.error("Upload failed:", error);
                // In demo without Supabase configured, we proceed with a note
                imageUrl = "(Image upload failed - Supabase not configured)";
            }
        }

        const message = `${t.product.whatsappMessage} [ ${displayTitle} ]
${imageUrl ? `${t.product.sizePhotoAttached}: ${imageUrl}` : ""}

${t.product.couponApplied}`;

        const link = generateWhatsAppLink(ARMA_PHONE_NUMBER, message);
        window.location.href = link;
        setIsUploading(false);
    };

    return (
        <main className="min-h-screen bg-white dark:bg-black pb-24 md:pt-4">
            {/* Header */}
            <div className="fixed top-0 left-0 right-0 p-4 flex justify-between items-center z-10 pointer-events-none md:hidden">
                <Link href="/" className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white pointer-events-auto hover:bg-white/30 transition-colors shadow-lg">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white pointer-events-auto shadow-lg">
                    <ShoppingBag className="w-6 h-6" />
                </div>
            </div>

            {/* Desktop Header (Back Button) */}
            <div className="hidden md:flex max-w-7xl mx-auto px-6 mb-4 items-center gap-4">
                <Link href="/" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                    <ArrowLeft className="w-6 h-6 text-gray-900 dark:text-white" />
                </Link>
                <span className="text-sm text-gray-500">{t.product.backToProducts}</span>
            </div>

            <div className="max-w-7xl mx-auto md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 lg:gap-16">

                    {/* Left Column: Image Slider */}
                    <div className="relative h-[65vh] md:h-auto w-full bg-gray-100 md:bg-transparent overflow-hidden md:rounded-3xl">
                        <div className="h-full w-full overflow-x-auto snap-x snap-mandatory flex scrollbar-hide md:aspect-[3/4]">
                            {product.image_urls.map((url: string, index: number) => (
                                <div key={index} className="relative h-full min-w-full snap-center">
                                    <Image
                                        src={url}
                                        alt={`${product.title} - Image ${index + 1}`}
                                        fill
                                        className="object-cover"
                                        priority={index === 0}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:hidden" />
                                </div>
                            ))}
                        </div>

                        {/* Dots Indicator */}
                        <div className="absolute bottom-12 md:bottom-6 left-0 right-0 flex justify-center gap-2 z-10">
                            {product.image_urls.map((_: any, index: number) => (
                                <div
                                    key={index}
                                    className="w-2 h-2 rounded-full bg-white/50 backdrop-blur-sm md:bg-white/80"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Content */}
                    <div className="px-6 py-8 -mt-10 md:mt-0 md:p-0 relative bg-white dark:bg-black rounded-t-[2.5rem] md:rounded-none shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:shadow-none min-h-[50vh] md:min-h-0 flex flex-col justify-center">
                        <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full mx-auto mb-8 md:hidden" />

                        <div className="flex justify-between items-start mb-6">
                            <div className="flex-1 pr-4">
                                <h1 className="text-3xl md:text-4xl font-bold dark:text-white mb-4 leading-tight font-sans">{displayTitle}</h1>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="flex items-center gap-1 bg-yellow-400/10 px-2 py-1 rounded-lg">
                                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                        <span className="font-bold text-yellow-700 dark:text-yellow-400">{product.rating}</span>
                                    </div>
                                    <span className="text-gray-400 text-sm border-l border-gray-200 pl-4">(120 {t.product.reviews})</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8 text-base md:text-lg">
                            {displayDescription}
                        </p>

                        {/* Custom Size Upload */}
                        <div className="mb-8">
                            <h3 className="font-bold mb-3 dark:text-white flex items-center gap-2 text-sm uppercase tracking-wider text-gray-400">
                                <span>{t.product.customSize}</span>
                                <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full normal-case tracking-normal">{t.product.recommended}</span>
                            </h3>
                            <label className="flex items-center gap-4 p-5 border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl cursor-pointer hover:border-primary hover:bg-primary/5 transition-all group relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="bg-white dark:bg-gray-800 p-3 rounded-full text-primary shadow-sm group-hover:scale-110 transition-transform relative z-10">
                                    <Upload className="w-6 h-6" />
                                </div>
                                <div className="flex-1 relative z-10">
                                    <p className="font-semibold dark:text-gray-200 group-hover:text-primary transition-colors">{t.product.attachPhoto}</p>
                                    <p className="text-xs text-gray-400 mt-0.5">{sizeImage ? sizeImage.name : t.product.uploadPlaceholder}</p>
                                </div>
                                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                            </label>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-4 mb-4 md:mb-0 sticky bottom-0 md:relative bg-white dark:bg-black md:bg-transparent p-4 md:p-0 border-t md:border-none border-gray-100 dark:border-gray-800 z-20">
                            <button
                                onClick={() => {
                                    addToCart({
                                        id: product.id,
                                        title: product.title,
                                        title_ar: product.title_ar,
                                        image: product.image_urls[0],
                                        size: selectedSize,
                                        sizeImage: sizeImage ? URL.createObjectURL(sizeImage) : undefined
                                    });
                                    alert(t.product.addedToCart);
                                }}
                                className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white py-4 rounded-full font-bold text-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <span>{t.product.addToCart}</span>
                                <ShoppingBag className="w-5 h-5" />
                            </button>

                            <button
                                onClick={handleCheckout}
                                disabled={isUploading}
                                className="flex-1 bg-gradient-to-r from-primary to-[#C5A028] text-white py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isUploading ? (
                                    <span className="animate-pulse">{t.product.processing}</span>
                                ) : (
                                    <>
                                        <span>{t.product.orderNow}</span>
                                        <ShoppingBag className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
