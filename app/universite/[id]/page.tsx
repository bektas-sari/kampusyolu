import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, MapPin, Users, GraduationCap, Building, Globe, Phone, Mail } from "lucide-react";
import Link from "next/link";

// Geçici veri - sonra Supabase'den çekeceğiz
const universityData = {
  1: {
    id: 1,
    name: "Boğaziçi Üniversitesi",
    location: "İstanbul, Beşiktaş",
    type: "Devlet",
    foundedYear: 1863,
    students: 18000,
    rating: 4.8,
    description: "Türkiye'nin en prestijli üniversitelerinden biri. Köklü tarihi ve akademik başarıları ile öne çıkar.",
    longDescription: `Boğaziçi Üniversitesi, 1863 yılında Robert Koleji olarak kurulmuş, 1971'de devlet üniversitesine dönüştürülmüştür. 
    İstanbul'un Avrupa yakasında, Bebek'teki ana kampüsü Boğaz manzarasına hakimdir. Mühendislik, fen-edebiyat, 
    iktisadi ve idari bilimler, eğitim ve uygulamalı bilimler fakülteleri ile 150'den fazla lisans ve lisansüstü program sunmaktadır.`,
    imageColor: "bg-blue-100",
    website: "https://www.boun.edu.tr",
    phone: "(0212) 359 54 00",
    email: "info@boun.edu.tr",
    faculties: ["Mühendislik", "Fen-Edebiyat", "İktisadi ve İdari Bilimler", "Eğitim"],
    features: ["Kütüphane", "Spor Salonu", "Yurt", "Kafeterya", "Laboratuvarlar"],
  },
  // Diğer üniversiteler için benzer veriler...
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { id } = await params;
  const university = universityData[id as keyof typeof universityData];
  
  if (!university) {
    notFound(); // 404 sayfası göster
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* GERİ DÖNÜŞ BUTONU */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Link 
            href="/universiteler" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Üniversitelere Geri Dön
          </Link>
        </div>
      </div>
      
      {/* HERO BÖLÜMÜ */}
      <div className={`${university.imageColor} py-12`}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <Badge className={university.type === "Devlet" ? "bg-green-500 mb-4" : "bg-purple-500 mb-4"}>
                {university.type} Üniversitesi
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                {university.name}
              </h1>
              <div className="flex items-center gap-4 text-gray-700">
                <div className="flex items-center gap-1">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{university.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-lg font-bold">{university.rating}</span>
                  <span className="text-gray-600">/5.0</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Button variant="outline" className="flex items-center gap-2">
                <Star className="w-4 h-4" />
                Değerlendir
              </Button>
              <Button className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                Yurtları Gör
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* ANA İÇERİK */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* SOL SÜTUN - DETAYLAR */}
          <div className="lg:col-span-2 space-y-8">
            {/* HAKKINDA */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">📖 Üniversite Hakkında</h2>
                <p className="text-gray-700 whitespace-pre-line">{university.longDescription}</p>
                
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">{university.foundedYear}</div>
                    <div className="text-sm text-gray-600">Kuruluş Yılı</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">
                      {university.students.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Toplam Öğrenci</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">150+</div>
                    <div className="text-sm text-gray-600">Bölüm Sayısı</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-700">%87</div>
                    <div className="text-sm text-gray-600">Memnuniyet Oranı</div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* FAKÜLTELER */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-bold mb-4">🎓 Fakülteler ve Bölümler</h2>
                <div className="flex flex-wrap gap-3">
                  {university.faculties.map((faculty, index) => (
                    <Badge key={index} variant="outline" className="text-base py-2 px-4">
                      {faculty}
                    </Badge>
                  ))}
                </div>
                <Button variant="link" className="mt-4 p-0">
                  Tüm bölümleri ve taban puanlarını gör →
                </Button>
              </CardContent>
            </Card>
          </div>
          
          {/* SAĞ SÜTUN - BİLGİ KARTI */}
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4">🏫 Üniversite Bilgileri</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-gray-500" />
                    <div>
                      <div className="font-medium">Web Sitesi</div>
                      <a href={university.website} className="text-blue-600 hover:underline">
                        {university.website.replace('https://', '')}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-gray-500" />
                    <div>
                      <div className="font-medium">Telefon</div>
                      <div>{university.phone}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-gray-500" />
                    <div>
                      <div className="font-medium">E-posta</div>
                      <div>{university.email}</div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h4 className="font-bold mb-2">Öne Çıkan Özellikler</h4>
                  <ul className="space-y-2">
                    {university.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            {/* HARİTA (GÖRSELLEŞTİRME) */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4">📍 Konum</h3>
                <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-red-500 mx-auto mb-2" />
                    <p className="font-medium">{university.location}</p>
                    <p className="text-sm text-gray-600">Harita görünümü aktif değil</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Haritada Göster
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}