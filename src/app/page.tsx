export default function Home() {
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
              
              <div className="alert alert-info small mb-4">
                <strong>Altyapı Durumu:</strong><br />
                ✅ Next.js + Bootstrap + Vercel<br />
                ⏳ Supabase entegrasyonu bekleniyor<br />
                ⏳ Paddle ödeme sistemi bekleniyor
              </div>

              <button className="btn btn-primary w-100 mb-2" disabled>
                Paketleri Görüntüle
              </button>
              <button className="btn btn-outline-secondary w-100" disabled>
                Giriş Yap / Kayıt Ol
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