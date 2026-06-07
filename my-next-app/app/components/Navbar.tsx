"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Navigation links
const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

const Logo = () => {
  return (
    <Link href="/" className="flex items-center space-x-2">
      <img src="/logo.svg" alt="Logo" className="size-6 dark:invert" />
    </Link>
  );
};

export default function Navbar() {
  return (
    <div className="bg-linear-to-br from-indigo-400 via-violet-600 to-indigo-600 px-4 pt-4 lg:pt-8">
      <header className="bg-background mx-auto max-w-5xl rounded-full px-4 md:px-6 shadow">
        <div className="flex h-14 items-center justify-between gap-4">
          {/* Left side */}
          <div className="flex flex-1 items-center gap-6 max-md:justify-between">
            <Logo />

            {/* Desktop Navigation */}
            <NavigationMenu className="max-md:hidden">
              <NavigationMenuList className="gap-2">
                {navigationLinks.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-primary rounded-full px-3 py-1.5 font-medium transition-colors"
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full text-sm"
            >
              <Link href="/signin">Sign In</Link>
            </Button>

            <Button size="sm" className="rounded-full text-sm">
              Get Started
            </Button>

            {/* Mobile Menu */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="group md:hidden">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d="M4 6H20"
                      className="transition-all group-aria-expanded:translate-y-1.5 group-aria-expanded:rotate-45"
                    />
                    <path
                      d="M4 12H20"
                      className="transition-all group-aria-expanded:opacity-0"
                    />
                    <path
                      d="M4 18H20"
                      className="transition-all group-aria-expanded:-translate-y-1.5 group-aria-expanded:-rotate-45"
                    />
                  </svg>
                </Button>
              </PopoverTrigger>

              <PopoverContent align="end" className="w-40 p-2 md:hidden">
                <NavigationMenu className="max-w-none">
                  <NavigationMenuList className="flex-col items-start gap-1">
                    {navigationLinks.map((link) => (
                      <NavigationMenuItem key={link.label} className="w-full">
                        <NavigationMenuLink asChild>
                          <Link
                            href={link.href}
                            className="block w-full rounded-md px-3 py-2 text-sm hover:bg-muted"
                          >
                            {link.label}
                          </Link>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </header>

      <main className="h-70" />
    </div>
  );
}
