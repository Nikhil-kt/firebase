"use client";
import React, { useState, useEffect } from "react";
import { deleteProduct, fetchProducts } from "../core/product";
import { collection, onSnapshot } from "firebase/firestore";
import { database } from "../core/firebase";
import { useRouter } from "next/navigation";

export default function Products() {
    const router = useRouter();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const productRef = collection(database, "Products");
        const unsubcribe = onSnapshot(productRef, (productSnapshot) => {
            const temp = productSnapshot.docs.map((product) => ({
                ...product.data(),
                id: product.id,
            }));
            setProducts(temp);
        });

        return () => unsubcribe();
    }, []);

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-300 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-10 text-center text-gray-900 drop-shadow-sm">
                    Product List
                </h1>

                {products.length === 0 ? (
                    <p className="text-center text-gray-600 text-lg">No products available.</p>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white shadow-xl rounded-3xl p-6 border border-gray-200 transition-all hover:shadow-2xl hover:-translate-y-2"
                            >
                                <div className="flex flex-col space-y-3">
                                    <h2 className="text-2xl font-semibold text-gray-900">
                                        {product.name}
                                    </h2>
                                    <p className="text-gray-500 text-sm">Category: {product.category}</p>

                                    <div className="flex justify-between items-center mt-3">
                                        <p className="text-2xl font-bold text-green-700">₹{product.price}</p>
                                        {product.discount > 0 && (
                                            <span className="text-sm bg-green-200 text-green-800 px-3 py-1 rounded-lg font-semibold">
                                                -{product.discount}%
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-sm text-gray-700 mt-1">
                                        Quantity: <span className="font-semibold text-gray-900">{product.quantity}</span>
                                    </p>

                                    <button
                                        onClick={async () => {
                                            await deleteProduct(product.id);
                                        }}
                                        className="mt-4 w-full bg-red-600 text-white py-3 rounded-xl font-medium hover:bg-red-700 transition-all shadow"
                                    >
                                        DELETE
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="flex justify-center mt-10">
                <button
                    className="bg-amber-600 text-white px-6 py-3 rounded-xl text-lg font-semibold shadow hover:bg-amber-700 transition-all"
                    onClick={() => router.push("/create-product")}
                >
                    Back
                </button>
            </div>
        </div>
    );
}