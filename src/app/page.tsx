'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [status, setStatus] = useState<string>('Bağlanıyor...')
  const [balance, setBalance] = useState<number | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  useEffect(() => {
    const init = async () => {
      // 1. Supabase bağlantı testi
      try {
        const { error } = await supabase.from('users').select('count', { count: 'exact', head: true })
        if (error) throw error
        setStatus('✅ Supabase bağlantısı başarılı')
      } catch (err: any) {
        setStatus('❌ Hata: ' + err.message)
        return
      }

      // 2. Kullanıcı oturumu kontrolü
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserEmail(user.email)
        // Bakiye sorgula
        const { data } = await supabase.from('users').select('balance').eq('id', user.id).single()
        if (data) setBalance(data.balance)
      }
    }
    init()
  }, [])

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div className="card-body text-center p-4">
              <h1 className="card-title h3 mb-3">eSIM Mağaza</h1>
              <p className="card-text text-muted mb-4">
                Global eSIM hizmetleri — Hızlı, Güvenli, Ekonomik
              </p>

              {/* Bağlantı Durumu */}
              <div className={`alert ${status.startsWith('✅') ? 'alert-success' : 'alert-info'} small mb-4`}>
                {status}
              </div>

              {/* Kullanıcı Bilgisi */}
              {userEmail && (
                <div className="mb-3">
                  <small className="text-muted d-block">Hoş geldiniz:</small>
                  <span className="fw-medium">{userEmail}</span>
                </div>
              )}

              {/* Bakiye Gösterimi */}
              <div className="mb-4">
                <small className="text-muted d-block">Bakiyeniz:</small>
                {balance !== null ? (
                  <span className="fs-5 fw-bold text-success">${balance.toFixed(2)}</span>
                ) : (
                  <span className="text-muted">Giriş yapın</span>
                )}
              </div>

              {/* Aksiyon Butonları */}
              <button className="btn btn-primary w-100 mb-2" disabled>
                Paketleri Görüntüle
              </button>
              <button className="btn btn-outline-secondary w-100" disabled>
                {userEmail ? 'Çıkış Yap' : 'Giriş Yap / Kayıt Ol'}
              </button>
            </div>
          </div>
          
          <p className="text-center small text-secondary mt-3">
            &copy; {new Date().getFullYear()} eSIM Bayilik
          </p>
        </div>
      </div>
    </main>
  )
}