"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Feather, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/Sheet";
import { useState } from "react";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path: string) => {
      if (path === "/" && pathname === "/") return true;
      if (path !== "/" && pathname?.startsWith(path)) return true;
      return false;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/40 backdrop-blur-md supports-[backdrop-filter]:bg-background/20">
      <div className="w-full max-w-[1280px] mx-auto flex h-16 items-center px-6 justify-between">
        <Link href="/" className="mr-8 flex items-center space-x-2 group">
          <Feather className="h-6 w-6 text-primary stroke-[1.5] group-hover:rotate-12 transition-transform" />
          <span className="font-playfair text-3xl font-normal text-primary tracking-tight">
            Signed
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex flex-1 items-center justify-end space-x-6">
            <nav className="flex items-center space-x-6 text-sm font-medium">
                <Link
                href="/"
                className={cn(
                    "relative transition-colors hover:text-primary text-xs uppercase tracking-wide font-semibold py-1",
                    isActive("/") ? "text-primary" : "text-muted-foreground"
                )}
                >
                Dashboard
                {isActive("/") && (
                    <span className="absolute left-0 bottom-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-50 duration-300" />
                )}
                </Link>
                <Link
                href="/blueprints"
                className={cn(
                    "relative transition-colors hover:text-primary text-xs uppercase tracking-wide font-semibold py-1",
                    isActive("/blueprints") ? "text-primary" : "text-muted-foreground"
                )}
                >
                Blueprints
                {isActive("/blueprints") && (
                    <span className="absolute left-0 bottom-0 w-full h-[2px] bg-primary animate-in fade-in zoom-in-50 duration-300" />
                )}
                </Link>
            </nav>
            
            <div className="flex items-center gap-3 pl-6 border-l border-muted">
                <Link href="/contracts/new">
                    <Button size="sm" className="font-semibold shadow-none h-9 text-xs tracking-wide">
                    New Contract
                    </Button>
                </Link>
            </div>
        </div>

        {/* Mobile Nav Trigger */}
        <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="-mr-2">
                        <Menu className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                    <SheetHeader className="text-left mb-6">
                        <SheetTitle className="font-playfair text-2xl font-normal text-primary flex items-center gap-2">
                             <Feather className="h-5 w-5" /> Signed
                        </SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col gap-6">
                        <nav className="flex flex-col gap-4">
                            <Link
                                href="/"
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "text-lg font-medium transition-colors hover:text-primary",
                                    isActive("/") ? "text-primary font-semibold" : "text-muted-foreground"
                                )}
                            >
                                Dashboard
                            </Link>
                            <Link
                                href="/blueprints"
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "text-lg font-medium transition-colors hover:text-primary",
                                    isActive("/blueprints") ? "text-primary font-semibold" : "text-muted-foreground"
                                )}
                            >
                                Blueprints
                            </Link>
                        </nav>
                        <div className="h-px bg-border my-2" />
                        <Link href="/contracts/new" onClick={() => setIsOpen(false)}>
                            <Button className="w-full font-semibold shadow-sm h-10 tracking-wide">
                                New Contract
                            </Button>
                        </Link>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
