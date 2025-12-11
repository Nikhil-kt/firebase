"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "../core/firebase";

export default function DashboardPage() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            alert("Logged out successfully!");
            router.push("/signin");
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Failed to logout");
        }
    };

    return (
        <>
            <div className="min-h-screen bg-linear-to-br from-blue-100 to-blue-200 p-8" suppressHydrationWarning>
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-4xl font-extrabold text-blue-700">Dashboard</h1>
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition-all"
                        >
                            Logout
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div
                            onClick={() => router.push("/products")}
                            className="bg-white shadow-lg rounded-lg p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <h2 className="text-2xl font-bold text-blue-600 mb-2">Products</h2>
                            <p className="text-gray-600">Manage your products</p>
                        </div>

                        <div
                            onClick={() => router.push("/events")}
                            className="bg-white shadow-lg rounded-lg p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <h2 className="text-2xl font-bold text-blue-600 mb-2">Events</h2>
                            <p className="text-gray-600">Manage your events</p>
                        </div>

                        <div
                            onClick={() => router.push("/c-product")}
                            className="bg-white shadow-lg rounded-lg p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <h2 className="text-2xl font-bold text-blue-600 mb-2">Create Product</h2>
                            <p className="text-gray-600">Add a new product</p>
                        </div>

                        <div
                            onClick={() => router.push("/addevent")}
                            className="bg-white shadow-lg rounded-lg p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <h2 className="text-2xl font-bold text-blue-600 mb-2">Create Event</h2>
                            <p className="text-gray-600">Add a new event</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
