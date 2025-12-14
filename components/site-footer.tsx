export function SiteFooter() {
  return (
    <footer className="border-t bg-gray-50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* BÖLÜM 1: LOGO ve AÇIKLAMA */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="font-bold text-white text-xl">K</span>
              </div>
              <span className="text-xl font-bold">KampusYolu</span>
            </div>
            <p className="text-gray-600 text-sm">
              Üniversite ve yurt hayatınızı kolaylaştıran en kapsamlı platform.
            </p>
          </div>
          
          {/* BÖLÜM 2: HIZLI LİNKLER */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Hızlı Bağlantılar</h3>
            <ul className="space-y-2">
              <li><a href="/universiteler" className="text-gray-600 hover:text-blue-600 text-sm">Üniversiteler</a></li>
              <li><a href="/yurtlar" className="text-gray-600 hover:text-blue-600 text-sm">Yurtlar</a></li>
              <li><a href="/kiralik-evler" className="text-gray-600 hover:text-blue-600 text-sm">Kiralık Evler</a></li>
              <li><a href="/blog" className="text-gray-600 hover:text-blue-600 text-sm">Blog</a></li>
            </ul>
          </div>
          
          {/* BÖLÜM 3: YARDIM */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Yardım</h3>
            <ul className="space-y-2">
              <li><a href="/sss" className="text-gray-600 hover:text-blue-600 text-sm">SSS</a></li>
              <li><a href="/iletisim" className="text-gray-600 hover:text-blue-600 text-sm">İletişim</a></li>
              <li><a href="/gizlilik" className="text-gray-600 hover:text-blue-600 text-sm">Gizlilik Politikası</a></li>
              <li><a href="/kullanim-kosullari" className="text-gray-600 hover:text-blue-600 text-sm">Kullanım Koşulları</a></li>
            </ul>
          </div>
          
          {/* BÖLÜM 4: İLETİŞİM */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Bize Ulaşın</h3>
            <p className="text-gray-600 text-sm mb-2">
              ✉️ info@kampusyolu.com
            </p>
            <p className="text-gray-600 text-sm">
              📞 0850 123 45 67
            </p>
            <div className="flex gap-3 mt-4">
              <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xs">FB</span>
              </div>
              <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xs">TW</span>
              </div>
              <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-xs">IG</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* ALT ÇİZGİ */}
        <div className="border-t mt-8 pt-8 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} KampusYolu.com - Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}