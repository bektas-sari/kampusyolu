import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Building2,
  Star,
  ChevronRight,
  Users,
  MapPin,
  Sparkles,
} from "lucide-react"

const featuredUniversities = [
  {
    id: 1,
    name: "Boğaziçi Üniversitesi",
    location: "İstanbul",
    rating: 4.8,
    students: "15.000+",
    imageColor: "bg-gradient-to-br from-blue-500 to-cyan-400",
  },
  {
    id: 2,
    name: "ODTÜ",
    location: "Ankara",
    rating: 4.7,
    students: "28.000+",
    imageColor: "bg-gradient-to-br from-red-500 to-pink-500",
  },
  {
    id: 3,
    name: "Koç Üniversitesi",
    location: "İstanbul",
    rating: 4.6,
    students: "7.000+",
    imageColor: "bg-gradient-to-br from-purple-500 to-indigo-500",
  },
]

export default function HomePage() {
  return (
    <div>

      {/* HERO */}
      <section className="relative gradient-primary text-white py-28">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Badge className="mb-6 bg-white/20 border-0">
            <Sparkles className="w-4 h-4 mr-2" />
            Türkiye'nin Lider Üniversite Platformu
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Üniversite Hayatın
            <span className="block text-yellow-300">Burada Başlıyor</span>
          </h1>

          <p className="text-lg text-blue-100 mb-10">
            Doğru üniversiteyi bul, güvenilir yurdu keşfet.
          </p>

          <div className="bg-white rounded-2xl p-4 shadow-xl">
            <Tabs defaultValue="university">
              <TabsList className="grid grid-cols-3 mb-4">
                <TabsTrigger value="university">Üniversite</TabsTrigger>
                <TabsTrigger value="dorm">Yurt</TabsTrigger>
                <TabsTrigger value="home">Ev</TabsTrigger>
              </TabsList>

              <TabsContent value="university">
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Üniversite adı veya şehir"
                      className="pl-12 h-12"
                    />
                  </div>
                  <Button className="gradient-primary text-white">
                    Ara
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* POPÜLER ÜNİVERSİTELER */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Türkiye'nin En Çok Tercih Edilen Üniversiteleri
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredUniversities.map((uni) => (
              <Link key={uni.id} href="#">
                <Card className="glass-card hover-lift overflow-hidden">
                  <div className={`h-40 ${uni.imageColor}`} />
                  <CardHeader>
                    <CardTitle>{uni.name}</CardTitle>
                    <div className="flex justify-between text-sm text-gray-600 mt-2">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {uni.location}
                      </span>
                      <span className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-400" />
                        {uni.rating}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-600">
                    <Users className="w-4 h-4 inline mr-1" />
                    {uni.students} öğrenci
                    <span className="float-right text-primary">
                      Detaylı İncele <ChevronRight className="inline w-4 h-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
