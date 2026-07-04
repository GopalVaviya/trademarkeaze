"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, LogOut } from "lucide-react";

interface AdminHeaderProps {
  email?: string;
}

export default function AdminHeader({ email }: AdminHeaderProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="border-b border-white/60 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#051b30] to-[#0e3d63] flex items-center justify-center shadow-md">
            <LayoutDashboard className="text-white" size={20} />
          </div>
          <div>
            <Link href="/admin" className="text-lg font-bold text-[#051b30]">
              Admin Panel
            </Link>
            {email && (
              <p className="text-xs text-gray-500">{email}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            asChild
            className="rounded-xl border-gray-200"
          >
            <Link href="/blogs">View Blog</Link>
          </Button>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="rounded-xl text-gray-600 hover:text-blue-950"
          >
            <LogOut size={16} />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
