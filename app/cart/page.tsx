"use client";

import { useCart } from "@/context/CartContext";
import { generateWhatsAppLink, ARMA_PHONE_NUMBER } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";
import { Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
    const { items, removeFromCart, clearCart } = useCart();
    const { language } = useLanguage();
    const t = translations[language];

    const handleCheckout = () => {
        if (items.length === 0) return;

        const itemsList = items
            .map((item, index) => {
                const displayTitle = language === 'ar' ? item.title_ar || item.title : item.title;
                return `${index + 1}. ${displayTitle} ${item.sizeImage ? `[${t.cart.sizePhotoAttached}]` : ""}`;
            })
            .join("\n");

        const message = `${t.cart.whatsappCartMessage}

${itemsList}

${t.product.couponApplied}

${t.cart.availabilityRequest}`;

        const link = generateWhatsAppLink(ARMA_PHONE_NUMBER, message);
        window.location.href = link;
    };

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black pt-24 pb-10 px-6">
            <div className="max-w-2xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <Link href="/" className="p-2 bg-white dark:bg-gray-900 rounded-full shadow-sm hover:scale-105 transition-transform">
                        <ArrowLeft className="w-5 h-5 dark:text-white" />
                    </Link>
                    <h1 className="text-2xl font-bold dark:text-white">{t.cart.myCart}</h1>
                </div>

                {items.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShoppingBag className="w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-xl font-bold dark:text-white mb-2">{t.cart.emptyTitle}</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">{t.cart.emptyMessage}</p>
                        <Link
                            href="/"
                            className="inline-block bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-primary/90 transition-colors"
                        >
                            {t.cart.startShopping}
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="space-y-4 mb-8">
                            {items.map((item, index) => (
                                <div
                                    key={`${item.id}-${index}`}
                                    className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-sm flex gap-4 items-center"
                                >
                                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold dark:text-white truncate">
                                            {language === 'ar' ? item.title_ar || item.title : item.title}
                                        </h3>
                                        {item.size && <p className="text-sm text-gray-500">Size: {item.size}</p>}
                                        {item.sizeImage && (
                                            <p className="text-xs text-primary flex items-center gap-1 mt-1">
                                                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                {t.cart.sizePhotoAttached}
                                            </p>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-800">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-500 dark:text-gray-400">{t.cart.totalItems}</span>
                                <span className="font-bold text-xl dark:text-white">{items.length}</span>
                            </div>
                            <button
                                onClick={handleCheckout}
                                className="w-full bg-gradient-to-r from-primary to-[#C5A028] text-white py-4 rounded-full font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all flex items-center justify-center gap-2"
                            >
                                <span>{t.cart.requestQuote}</span>
                                <ShoppingBag className="w-5 h-5" />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </main>
    );
}
