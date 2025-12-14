import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Star, MapPin, Users, GraduationCap } from "lucide-react";
import Link from "next/link";

// Geçici veri - sonra veritabanından çekeceğiz
const universities = [
  {
    id: 1,
    name: "Boğaziçi Üniversitesi",
    location: "İstanbul",
    type: "Devlet",
    students: 18000,
    rating: 4.8,
    description: "Türkiye'nin en prestijli üniversitelerinden biri",
    imageColor: "bg-blue-100",
  },
  {
    id: 2,
    name: "Orta Doğu Teknik Üniversitesi",
    location: "Ankara",
    type: "Devlet",
    students: 28000,
    rating: 4.7,
    description: "Mühendislik ve teknoloji alanında lider",
    imageColor: "bg-red-100",
  },
  {
    id: 3,
    name: "İstanbul Teknik Üniversitesi",
    location: "İstanbul",
    type: "Devlet",
    students: 22000,
    rating: 4.6,
    description: "Teknik eğitimde köklü bir kurum",
    imageColor: "bg-green-100",
  },
  {
    id: 4,
    name: "Koç Üniversitesi",
    location: "İstanbul",
    type: "Vakıf",
    students: 7500,
    rating: 4.9,
    description: "Araştırma odaklı vakıf üniversitesi",
    imageColor: "bg-purple-100",
  },
  {
    id: 5,
    name: "Hacettepe Üniversitesi",
    location: "Ankara",
    type: "Devlet",
    students: 45000,
    rating: 4.5,
    description: "Tıp ve sağlık bilimlerinde öncü",
    imageColor: "bg-yellow-100",
  },
  {
    id: 6,
    name: "Sabancı Üniversitesi",
    location: "İstanbul",
    type: "Vakıf",
    students: 6000,
    rating: 4.8,
    description: "İnovatif eğitim modeli",
    imageColor: "bg-pink-100",
  },
];

export default function UniversitiesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* HERO BÖLÜMÜ */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Üniversiteler</h1>
          <p className="text-xl opacity-90">
            Türkiye'deki tüm üniversiteleri keşfedin, detaylı bilgilere ulaşın ve karşılaştırın.
          </p>
          
          {/* ARAMA ÇUBUĞU */}
          <div className="mt-8 max-w-3xl">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Üniversite adı, şehir veya bölüm ara..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <Button className="px-6">Ara</Button>
            </div>
            
            {/* FİLTRELER */}
            <div className="flex flex-wrap gap-3 mt-4">
              <Badge variant="secondary" className="cursor-pointer">Tümü</Badge>
              <Badge variant="outline" className="cursor-pointer">Devlet</Badge>
              <Badge variant="outline" className="cursor-pointer">Vakıf</Badge>
              <Badge variant="outline" className="cursor-pointer">İstanbul</Badge>
              <Badge variant="outline" className="cursor-pointer">Ankara</Badge>
              <Badge variant="outline" className="cursor-pointer">İzmir</Badge>
            </div>
          </div>
        </div>
      </div>
      
      {/* İÇERİK */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {universities.length} Üniversite Listeleniyor
            </h2>
            <p className="text-gray-600">İstediğiniz üniversiteyi detaylı inceleyin</p>
          </div>
          
          <div className="flex items-center gap-4">
            <select className="border rounded-lg px-3 py-2">
              <option>Sırala: En Popüler</option>
              <option>En Yüksek Puan</option>
              <option>En Fazla Öğrenci</option>
              <option>Alfabetik</option>
            </select>
          </div>
        </div>
        
        {/* ÜNİVERSİTE KARTLARI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {universities.map((uni) => (
            <Card key={uni.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              <div className={`h-40 ${uni.imageColor} relative`}>
                <div className="absolute bottom-4 left-4">
                  <Badge className={uni.type === "Devlet" ? "bg-green-500" : "bg-purple-500"}>
                    {uni.type}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold">{uni.rating}</span>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl">{uni.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {uni.location}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <p className="text-gray-600 mb-4">{uni.description}</p>
                
                <div className="flex justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{uni.students.toLocaleString()} öğrenci</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <GraduationCap className="w-4 h-4" />
                    <span>150+ bölüm</span>
                  </div>
                </div>
                
<Link href={`/universite/${uni.id}`}>
  <Button className="w-full mt-4">Detaylı İncele</Button>
</Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}