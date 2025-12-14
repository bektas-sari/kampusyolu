'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Menu, X, Search, User, Crown, Bell, Home, 
  Building2, MessageSquare, HelpCircle
} from 'lucide-react'

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass-card border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-display font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                KampusYolu
              </span>
              <span className="text-xs text-gray-500 block -mt-1">Üniversite Ekosistemi</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link href="/" className="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Ana Sayfa
            </Link>
            <Link href="/universiteler" className="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Üniversiteler
            </Link>
            <Link href="/yurtlar" className="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Yurtlar
            </Link>
            <Link href="/kiralik" className="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Kiralık Evler
            </Link>
            <Link href="/degerlendirmeler" className="px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 hover:text-primary-600 font-medium transition-colors">
              Değerlendirmeler
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="w-5 h-5" />
            </Button>
            
            <Button variant="ghost" size="icon" className="hidden md:flex relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            
            <Button variant="outline" className="hidden md:flex items-center gap-2 border-primary-200 text-primary-700 hover:bg-primary-50">
              <User className="w-4 h-4" />
              Giriş Yap
            </Button>
            
            <Button className="hidden md:flex gradient-premium text-gray-900 hover:opacity-90 items-center gap-2">
              <Crown className="w-4 h-4" />
              Premium
            </Button>
            
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t mt-2">
            <div className="space-y-2">
              <Link href="/" className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                <Home className="w-5 h-5 mr-3" />
                Ana Sayfa
              </Link>
              <Link href="/universiteler" className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                <Building2 className="w-5 h-5 mr-3" />
                Üniversiteler
              </Link>
              <Link href="/yurtlar" className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                <Home className="w-5 h-5 mr-3" />
                Yurtlar
              </Link>
              <Link href="/degerlendirmeler" className="flex items-center px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700">
                <MessageSquare className="w-5 h-5 mr-3" />
                Değerlendirmeler
              </Link>
              <div className="pt-4 border-t">
                <Button className="w-full mb-2" variant="outline">
                  <User className="w-4 h-4 mr-2" />
                  Giriş Yap
                </Button>
                <Button className="w-full gradient-premium text-gray-900">
                  <Crown className="w-4 h-4 mr-2" />
                  Premium'a Yükselt
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}