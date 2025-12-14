import { Button } from "@/components/ui/button";


export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      {/* Container: Ekranın tamamını kapla, gradient arkaplan, padding */}
      
      <div className="max-w-6xl mx-auto">
        {/* Container: İçeriği ortala ve maksimum genişlik ver */}
        
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🎓 KampusYolu.com
          </h1>
          <p className="text-xl text-gray-600">
            Üniversite ve yurt hayatınızın yol haritası
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Grid sistemi: Mobilde 1, masaüstünde 3 sütun */}
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold text-blue-700 mb-3">🏛️ Üniversiteler</h2>
            <p className="text-gray-700">
              Tüm üniversiteleri detaylı inceleyin, bölüm puanlarını görün, kampüs hayatını keşfedin.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold text-green-700 mb-3">🏠 Konaklama</h2>
            <p className="text-gray-700">
              Üniversite yakınındaki yurtları ve kiralık evleri bulun, yorumları okuyun.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-2xl font-bold text-purple-700 mb-3">⭐ Yorumlar</h2>
            <p className="text-gray-700">
              Gerçek öğrencilerden deneyimleri okuyun, kendi yorumlarınızı paylaşın.
            </p>
          </div>
        </div>
        
        <div className="mt-12 text-center">
<Button size="lg" className="text-lg rounded-full px-8 py-6">
  Keşfetmeye Başla →
</Button>
          <p className="mt-6 text-gray-500 text-sm">
            Şu anda <span className="font-bold text-blue-600">4.231</span> aktif kullanıcı, <span className="font-bold text-green-600">127</span> üniversite ve <span className="font-bold text-purple-600">589</span> konaklama seçeneği
          </p>
        </div>
      </div>
    </div>
  );
}