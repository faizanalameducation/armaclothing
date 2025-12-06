"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

export function TopBar() {
    const pathname = usePathname();
    const { cartCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const { language, toggleLanguage } = useLanguage();
    const t = translations[language];

    // Hide on admin pages
    if (pathname.startsWith("/admin")) return null;

    return (
        <header className="fixed top-0 left-0 right-0 z-40 py-4 px-6 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto">

                {/* --- Mobile Layout (< md) --- */}
                <div className="flex md:hidden justify-between items-center w-full relative">
                    {/* Left: Search */}
                    <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                        <Search className="w-6 h-6" />
                    </button>

                    {/* Center: Logo */}
                    <Link href="/" className="absolute left-1/2 -translate-x-1/2 w-28 h-10 transition-transform hover:scale-105">
                        <Image
                            src="/assets/Brand Logo/Arma Clothing Brand Logo.png"
                            alt="ARMA"
                            fill
                            className="object-contain dark:hidden"
                            style={{ filter: "invert(1)" }}
                            priority
                        />
                        <Image
                            src="/assets/Brand Logo/Arma Clothing Brand Logo.png"
                            alt="ARMA"
                            fill
                            className="object-contain hidden dark:block"
                            priority
                        />
                    </Link>

                    {/* Right: Theme Toggle & Cart */}
                    <div className="flex items-center gap-1">
                        <button
                            onClick={toggleLanguage}
                            className="p-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
                        >
                            {language === "en" ? "AR" : "EN"}
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>

                        <Link href="/cart" className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors relative">
                            <ShoppingBag className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* --- Desktop Layout (>= md) --- */}
                <div className="hidden md:flex justify-between items-center w-full gap-8">
                    {/* Left: Logo */}
                    <Link href="/" className="relative w-32 h-12 transition-transform hover:scale-105 flex-shrink-0">
                        <Image
                            src="/assets/Brand Logo/Arma Clothing Brand Logo.png"
                            alt="ARMA"
                            fill
                            className="object-contain dark:hidden"
                            style={{ filter: "invert(1)" }}
                            priority
                        />
                        <Image
                            src="/assets/Brand Logo/Arma Clothing Brand Logo.png"
                            alt="ARMA"
                            fill
                            className="object-contain hidden dark:block"
                            priority
                        />
                    </Link>

                    {/* Center: Wide Search Bar */}
                    <div className="flex-1 max-w-2xl">
                        <div className="bg-white dark:bg-black text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-full px-6 py-3 flex items-center gap-3 shadow-sm focus-within:shadow-md transition-shadow">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder={t.topbar.searchPlaceholder}
                                className="bg-transparent flex-1 outline-none text-gray-900 dark:text-white placeholder:text-gray-400"
                            />
                        </div>
                    </div>

                    {/* Right: Icons */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={toggleLanguage}
                            className="p-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:text-primary transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center"
                        >
                            {language === "en" ? "AR" : "EN"}
                        </button>
                        <button
                            onClick={toggleTheme}
                            className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
                            aria-label="Toggle Theme"
                        >
                            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>

                        <Link href="/cart" className="relative group p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                            <ShoppingBag className="w-6 h-6 text-gray-900 dark:text-white" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
