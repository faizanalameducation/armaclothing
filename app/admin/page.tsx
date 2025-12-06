"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function AdminDashboard() {
    const [products, setProducts] = useState<any[]>([]);
    const [isAdding, setIsAdding] = useState(false);
    const [newProduct, setNewProduct] = useState({
        title: "",
        price: "",
        category: "Abaya",
        description: "",
    });
    const [imageFile, setImageFile] = useState<File | null>(null);

    // Mock fetch if DB empty
    useEffect(() => {
        // In real app: fetch from Supabase
        // const { data } = await supabase.from('products').select('*');
        // setProducts(data || []);
        setProducts([
            { id: "1", title: "Classic Black Abaya", price: 450, category: "Abaya" },
            { id: "2", title: "Beige Silk Hijab", price: 120, category: "Hijab" },
        ]);
    }, []);

    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        // Upload image logic here
        // Insert into DB logic here

        // Mock update
        setProducts([...products, { ...newProduct, id: Date.now().toString() }]);
        setIsAdding(false);
        setNewProduct({ title: "", price: "", category: "Abaya", description: "" });
        setImageFile(null);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-black p-6 pb-24">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold dark:text-white">Admin Dashboard</h1>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium"
                >
                    <Plus className="w-5 h-5" />
                    Add Product
                </button>
            </div>

            {isAdding && (
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg mb-8 animate-in fade-in slide-in-from-top-4">
                    <h2 className="text-xl font-bold mb-4 dark:text-white">New Product</h2>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                placeholder="Product Title"
                                value={newProduct.title}
                                onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                                className="p-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:border-primary"
                                required
                            />
                            <input
                                type="number"
                                placeholder="Price (MAD)"
                                value={newProduct.price}
                                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                className="p-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:border-primary"
                                required
                            />
                        </div>
                        <select
                            value={newProduct.category}
                            onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:border-primary"
                        >
                            <option value="Abaya">Abaya</option>
                            <option value="Hijab">Hijab</option>
                            <option value="Accessories">Accessories</option>
                        </select>
                        <textarea
                            placeholder="Description"
                            value={newProduct.description}
                            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:border-gray-700 dark:text-white outline-none focus:border-primary"
                            rows={3}
                        />
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                className="hidden"
                                id="prod-image"
                            />
                            <label htmlFor="prod-image" className="cursor-pointer flex flex-col items-center gap-2">
                                <ImageIcon className="w-8 h-8 text-gray-400" />
                                <span className="text-gray-500">{imageFile ? imageFile.name : "Upload Product Image"}</span>
                            </label>
                        </div>
                        <button type="submit" className="w-full bg-black dark:bg-white dark:text-black text-white py-3 rounded-lg font-bold hover:opacity-90 transition-opacity">
                            Save Product
                        </button>
                    </form>
                </div>
            )}

            <div className="grid gap-4">
                {products.map((p) => (
                    <div key={p.id} className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm flex justify-between items-center">
                        <div>
                            <h3 className="font-bold dark:text-white">{p.title}</h3>
                            <p className="text-sm text-gray-500">{p.category} • {p.price} MAD</p>
                        </div>
                        <button className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-2 rounded-full transition-colors">
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
