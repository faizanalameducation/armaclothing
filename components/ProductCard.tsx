import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

export interface Product {
    id: string;
    title: string;
    title_ar?: string;
    price: number;
    image_urls: string[];
    rating?: number;
    category?: string;
}

export function ProductCard({ product }: { product: Product }) {
    return (
        <Link href={`/product/${product.id}`} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-900 mb-3 shadow-sm">
                <Image
                    src={product.image_urls?.[0] || "https://images.unsplash.com/photo-1585032875364-7d4c1800263e?q=80&w=1000&auto=format&fit=crop"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-2 right-2 bg-black/40 backdrop-blur-md px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium text-white">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating || 5.0}</span>
                </div>
            </div>
            <h3 className="font-medium text-sm truncate text-gray-900 dark:text-white mb-1 group-hover:text-primary transition-colors">{product.title}</h3>
        </Link>
    );
}
