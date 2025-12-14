'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { 
  Crown, Star, Zap, Shield, EyeOff, Gift, Clock, 
  TrendingUp, CheckCircle, XCircle, Bell
} from 'lucide-react'

export default function PremiumDashboard() {
  const benefits = [
    { icon: EyeOff, text: 'Reklamsız Deneyim', active: true },
    { icon: Zap, text: 'Öncelikli İlan Görünürlüğü', active: true },
    { icon: Gift, text: 'Özel İndirimler', active: true },
    { icon: Shield, text: 'Güvenli Ödeme', active: true },
    { icon: Clock, text: '7/24 Premium Destek', active: true },
  ]

  return (
    <div className="space-y-6">
      {/* Premium Header */}
      <Card className="gradient-premium border-0 overflow-hidden">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-6 h-6" />
                <Badge className="bg-white/20 text-white border-0">AKTİF</Badge>
              </div>
              <CardTitle className="text-2xl text-gray-900">Premium Üye</CardTitle>
              <CardDescription className="text-gray-800">
                Premium avantajların keyfini çıkarıyorsun
              </CardDescription>
            </div>
            <Button variant="outline" className="bg-white/20 hover:bg-white/30 border-white text-white">
              Yönet
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-900">{benefit.text}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Usage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary-600" />
              İlan Görünürlüğü
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Bugünkü Görüntülenme</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <Progress value={65} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Toplam Tıklama</span>
                  <span className="font-semibold">89</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Bell className="w-5 h-5 mr-2 text-primary-600" />
              Premium Bildirimler
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { text: 'Yeni yurt indirimi mevcut', time: '2 saat önce', type: 'success' },
                { text: 'Premium süreniz 7 gün sonra bitiyor', time: '1 gün önce', type: 'warning' },
                { text: 'Özel etkinlik davetiniz var', time: '2 gün önce', type: 'info' },
              ].map((notif, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
                  {notif.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  ) : notif.type === 'warning' ? (
                    <XCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                  ) : (
                    <Star className="w-5 h-5 text-blue-500 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{notif.text}</p>
                    <p className="text-xs text-gray-500">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Premium Süresi</CardTitle>
            <CardDescription>30 gün kaldı</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">30</div>
              <p className="text-sm text-gray-600 mb-4">gün kaldı</p>
              <div className="space-y-3">
                <Button className="w-full gradient-premium text-gray-900 hover:opacity-90">
                  Süreyi Uzat
                </Button>
                <Button variant="outline" className="w-full">
                  Aboneliği Yönet
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}