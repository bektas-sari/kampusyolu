import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { MapPin, Users, Star, Building } from 'lucide-react'

// Önce local interface tanımla
interface LocalUniversity {
  id: string
  name: string
  slug: string
  location: string
  type: 'Devlet' | 'Vakıf' | 'Vakıf MYO'
  description?: string
  total_students?: number
  world_ranking?: number
  established_year?: number
}

interface UniversityCardProps {
  university: LocalUniversity
}

export default function UniversityCard({ university }: UniversityCardProps) {
  return (
    <Link href={`/universite/${university.slug}`}>
      <Card className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">{university.name}</CardTitle>
              <CardDescription className="flex items-center gap-1 mt-1">
                <MapPin className="w-4 h-4" />
                {university.location}
              </CardDescription>
            </div>
            <Badge variant={university.type === 'Devlet' ? 'default' : 'secondary'}>
              {university.type}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground line-clamp-2 mb-4">
            {university.description || 'Açıklama bulunmuyor'}
          </p>
          
          <div className="space-y-2 mb-4">
            {university.total_students && (
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4" />
                <span>{university.total_students.toLocaleString()} öğrenci</span>
              </div>
            )}
            {university.world_ranking && (
              <div className="flex items-center gap-2 text-sm">
                <Star className="w-4 h-4" />
                <span>Dünya Sıralaması: #{university.world_ranking}</span>
              </div>
            )}
            {university.established_year && (
              <div className="flex items-center gap-2 text-sm">
                <Building className="w-4 h-4" />
                <span>Kuruluş: {university.established_year}</span>
              </div>
            )}
          </div>
          
          <Button className="w-full">Detaylı İncele</Button>
        </CardContent>
      </Card>
    </Link>
  )
}