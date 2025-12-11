"use client";
import { useState } from "react";
import { loginWithEmail } from "../core/auth";
import { useRouter } from "next/navigation";

export default function SignInPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100" suppressHydrationWarning>
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Sign In
                </h1>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(event) => setEmail(event.target.value)}
                            value={email}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={(event) => setPassword(event.target.value)}
                            value={password}
                            required
                        />
                    </div>

                    <button
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md font-medium transition-colors"
                        onClick={async () => {
                            try {
                                await loginWithEmail(email, password);
                                alert("Login successful!");
                                router.push("/dashboard");
                            } catch (error) {
                                console.error("Login failed:", error);
                                alert("Login failed. Please check your credentials.");
                            }
                        }}
                    >
                        Sign In
                    </button>
                </div>

                <div className="text-center mt-4">
                    <p className="text-sm text-gray-600">
                        Don't have an account?{" "}
                        <button
                            onClick={() => router.push("/")}
                            className="text-blue-500 hover:text-blue-600 font-medium"
                        >
                            Sign up
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
}