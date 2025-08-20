"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { useStoreUser } from "@/hooks/use-store-user";
import { BarLoader } from "react-spinners";
import { Authenticated, Unauthenticated } from "convex/react";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const { isLoading } = useStoreUser();
  const path = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header
  className="fixed top-0 w-full z-50 transition-all duration-300 
             bg-transparent backdrop-blur-sm"
>
  <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
    {/* Logo */}
    <Link href="/" className="flex items-center gap-2">
      <Image
        src={"/logos/logo-s.png"}
        alt="SplitHub Logo"
        width={140}
        height={50}
        className="h-9 w-auto object-contain"
      />
    </Link>

    {/* Links */}
    {path === "/" && (
      <div className="hidden md:flex items-center gap-8">
        <Link
          href="#features"
          className="text-sm font-medium text-white/90 hover:text-green-500 transition"
        >
          Features
        </Link>
        <Link
          href="#how-it-works"
          className="text-sm font-medium text-white/90 hover:text-green-500 transition"
        >
          How It Works
        </Link>
      </div>
    )}

    {/* Actions */}
    <div className="flex items-center gap-4">
      <Unauthenticated>
        <SignInButton>
          <Button variant="ghost" className="text-white/90 hover:text-green-500">
            Sign In
          </Button>
        </SignInButton>

        <SignUpButton>
          <Button className="bg-green-600 hover:bg-green-700 rounded-full text-white">
            Get Started
          </Button>
        </SignUpButton>
      </Unauthenticated>

      <Authenticated>
        <Link href="/dashboard">
          <Button
            variant="outline"
            className="hidden md:inline-flex items-center gap-2 rounded-full text-white border-white hover:text-green-500 hover:border-green-500"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
        </Link>
        <UserButton
          appearance={{
            elements: { avatarBox: "w-10 h-10" },
          }}
          afterSignOutUrl="/"
        />
      </Authenticated>
    </div>
  </nav>
</header>

  );
}
