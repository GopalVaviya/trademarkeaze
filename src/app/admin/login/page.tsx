"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { FormInput } from "../_components/form-field";
import { Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
            <ShieldCheck size={18} strokeWidth={2.5} />
            <div className="text-sm font-bold uppercase tracking-wider">Admin</div>
          </div>
          <h1 className="text-3xl font-bold text-blue-950 mb-2 tracking-tight">
            Admin Login
          </h1>
          <p className="text-gray-600">
            Sign in to manage blog posts
          </p>
        </div>

        <div className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <Lock className="text-blue-900" size={22} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-blue-950">Welcome back</h2>
              <p className="text-sm text-gray-500">Enter your credentials</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <FormInput
              label="Email Address"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />

            <FormInput
              label="Password"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-blue-900 to-blue-950 hover:shadow-lg hover:shadow-blue-900/20 transition-all duration-300 py-6"
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
