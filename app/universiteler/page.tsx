import { createClient } from '@/lib/supabase/server'
import UniversityCard from '@/components/university-card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search, Filter, Building } from 'lucide-react'

export default async function UniversitiesPage() {
  const supabase = await createClient()
  
  const { data: universities, error } = await supabase
    .from('universities')
    .select('*')
    .order('name')

  if (error) {
    console.error('Veri çekme hatası:', error)
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Tüm Üniversiteler</h1>
        <p className="text-red-500">Üniversiteler yüklenirken bir hata oluştu.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Tüm Üniversiteler</h1>
      <p className="text-muted-foreground mb-8">
        Türkiye'deki üniversiteleri keşfedin, detaylı bilgilere ulaşın ve yorumları okuyun.
      </p>
      
      {/* ... geri kalan kod aynı ... */}
    </div>
  )
}