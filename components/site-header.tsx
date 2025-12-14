import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="font-bold text-white">K</span>
          </div>
          <Link href="/" className="text-xl font-bold text-gray-800">
            KampusYolu
          </Link>
        </div>
        
        {/* ANA MENÜ */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/universiteler" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Üniversiteler
          </Link>
          <Link href="/yurtlar" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Yurt & Evler
          </Link>
          <Link href="/yorumlar" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Yorumlar
          </Link>
          <Link href="/blog" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Blog
          </Link>
        </nav>
        
        {/* SAĞ TARAF BUTONLARI */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm">
            Giriş Yap
          </Button>
          <Button size="sm">
            Kayıt Ol
          </Button>
        </div>
      </div>
    </header>
  );
}