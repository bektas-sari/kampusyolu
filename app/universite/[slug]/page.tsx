import { createClient, createStaticClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, 
  Globe, 
  Mail, 
  Phone, 
  Calendar, 
  Users, 
  GraduationCap, 
  Building,
  Star,
  CheckCircle,
  XCircle
} from 'lucide-react'
import type { Metadata } from 'next'

interface UniversityDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: UniversityDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const supabase = createStaticClient()
  
  const { data: university } = await supabase
    .from('universities')
    .select('name, description, location')
    .eq('slug', slug)
    .single()

  return {
    title: `${university?.name} - KampusYolu`,
    description: `${university?.name} hakkında detaylı bilgiler, bölümler, yorumlar ve puanlar. ${university?.description?.substring(0, 150)}...`,
    keywords: [`${university?.name}`, `${university?.location} üniversiteleri`, 'üniversite yorumları', 'üniversite puanları'],
    openGraph: {
      title: `${university?.name} - KampusYolu`,
      description: `${university?.description?.substring(0, 150)}...`,
      type: 'website',
    },
  }
}

export async function generateStaticParams() {
  const supabase = createStaticClient()
  
  const { data: universities } = await supabase
    .from('universities')
    .select('slug')

  return universities?.map((university) => ({
    slug: university.slug,
  })) || []
}

export default async function UniversityDetailPage({ params }: UniversityDetailPageProps) {
  const { slug } = await params
  const supabase = await createClient()
  
  const { data: university, error } = await supabase
    .from('universities')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error || !university) {
    notFound()
  }

  const { data: departments } = await supabase
    .from('departments')
    .select('*')
    .eq('university_id', university.id)

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*, profiles(full_name, avatar_url)')
    .eq('university_id', university.id)
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* ... sayfa içeriği aynı kalacak ... */}
    </div>
  )
}