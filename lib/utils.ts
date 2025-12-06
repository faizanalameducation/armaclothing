import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function generateWhatsAppLink(phone: string, text: string) {
    // Remove non-numeric characters from phone number
    const cleanPhone = phone.replace(/\D/g, '');
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export const ARMA_PHONE_NUMBER = "917061969508"; // Updated number
