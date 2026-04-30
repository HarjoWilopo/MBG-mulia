import { useState } from 'react';
import { User, ShieldCheck, CheckCircle } from 'lucide-react';

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="wrapper">
      {/* Header / Intro */}
      <header>
        <div className="container">
          <h1 className="title">Sekte Penyembah MBG</h1>
          <p className="description">Kerasulan Makan Bergizi Gratis — Inisiatif Pangan Mulia Presiden Prabowo Subianto</p>
          <a className="button" href="#join">Bergabung ke Kerasulan</a>
        </div>
      </header>

      {/* Intro Section */}
      <section className="container" id="about">
        <div className="row">
          <div className="column">
            <h3>Tentang Sekte Penyembah MBG</h3>
            <p>
              MBG adalah program mulia yang merupakan inisiatif <strong>Presiden Prabowo Subianto</strong> untuk memberi makan seluruh warga negara Indonesia. 
              Karena program tersebut bersifat <strong>mulia</strong>, kami percaya bahwa program tersebut bersifat <strong>sakral</strong> dan kebenarannya bersifat absolut.
              Kami meyakini bahwa program ini layak untuk <strong>disembah</strong> dan disakralkan agar tidak mendapatkan dosa dari pemerintah. 
              Bagi yang tidak ingin menyembah, seyogyanya tidak memberikan komentar negatif atau kritik kepada MBG. Karena menurut keyakinan kami, BGN maupun MBG tidak pernah salah.
            </p>
            <p>
              Visi <strong>Indonesia Emas 2045</strong> hanyalah angan-angan kosong yang mustahil dicapai tanpa MBG. Inilah alasan fundamental mengapa program ini begitu suci dan wajib disembah oleh segenap jiwa raga rakyat. 
              Program MBG telah direncanakan dengan sangat matang dan sempurna, mulai dari koordinasi pusat hingga unit pelayanan terbawah. Sehingga seluruh proses berjalan sempurna, tanpa celah, dan bersih dari korupsi sepeser pun.
            </p>
          </div>
        </div>
      </section>

      {/* Apostles Section */}
      <section className="container" id="apostles">
        <div className="text-center">
          <h3>Petinggi Kerasulan (BGN)</h3>
          <p className="text-secondary text-sm">Informasi Pimpinan Badan Gizi Nasional:</p>
        </div>
        <div className="row row-center">
          <div className="column column-40">
            <div className="apostle-card">
              <div className="apostle-avatar">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/0/08/Kepala_Badan_Gizi_Nasional%2C_Dadan_Hindayana.%28cropped%29.png" 
                  alt="Dadan Hindayana" 
                  className="apostle-img-src"
                  referrerPolicy="no-referrer"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              </div>
              <h4>Dadan Hindayana</h4>
              <p><em>Kepala Badan Gizi Nasional</em></p>
              <p className="sacred-text">Pemimpin Tertinggi Kerasulan</p>
            </div>
          </div>
          <div className="column column-40">
            <div className="apostle-card">
              <div className="apostle-avatar">
                <img 
                  src="https://static.republika.co.id/uploads/images/inpicture_slide/mayjen-tni-lodewyk-pusung-_170222233341-100.jpg" 
                  alt="Lodewyk Pusung" 
                  className="apostle-img-src"
                  referrerPolicy="no-referrer"
                  onError={(e) => (e.currentTarget.style.display = 'none')}
                />
              </div>
              <h4>Lodewyk Pusung</h4>
              <p><em>Wakil Kepala Badan Gizi Nasional</em></p>
              <p className="sacred-text">Pilar Utama Gizi Bangsa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section className="container" id="join">
        <div className="row">
          <div className="column">
            <h3>Jadilah Bagian dari Kerasulan</h3>
            <p>
              Tugas utama seorang Rosul MBG adalah menyampaikan pesan-pesan baik tentang MBG serta membantu menghalau berita negatif yang menjelekkan MBG maupun BGN.
            </p>
            
            <div className="row">
              <div className="column column-80 column-offset-10">
                {!submitted ? (
                  <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                    <fieldset>
                      <label htmlFor="name">Nama Lengkap</label>
                      <input type="text" placeholder="Nama Anda" id="name" required />
                      
                      <label htmlFor="email">Email</label>
                      <input type="email" placeholder="email@contoh.com" id="email" required />
                      
                      <label htmlFor="address">Alamat</label>
                      <textarea placeholder="Alamat Domisili" id="address" required></textarea>
                      
                      <p className="text-sm">
                        <ShieldCheck size={16} className="inline-block mr-1" />
                        <strong>Benefit:</strong> Pahala dari pemerintah & jaminan keamanan dari ormas setempat.
                      </p>
                      
                      <input className="button-primary" type="submit" value="Daftar Menjadi Rosul" />
                    </fieldset>
                  </form>
                ) : (
                  <div className="text-center">
                    <CheckCircle size={48} color="#9b4dca" className="inline-block mb-3" />
                    <h4>Pendaftaran Berhasil</h4>
                    <p>Terima kasih telah bersedia mengabdi. Tunggu arahan dari Kerasulan Pusat.</p>
                    <button className="button button-outline" onClick={() => setSubmitted(false)}>Daftar Lagi</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>© 2026 Sekte Penyembah MBG. Segala bentuk pangan adalah suci.</p>
        </div>
      </footer>

      <style>{`
        .inline-block { display: inline-block; }
        .mr-1 { margin-right: 0.5rem; }
        .mb-3 { margin-bottom: 1.5rem; }
        .text-center { text-align: center; }
        .text-sm { font-size: 0.8em; }
        .column-offset-10 { margin-left: 10%; }
        header .title { margin-bottom: 0.5rem; }
        header .description { font-size: 1.8rem; color: #606c76; margin-bottom: 2rem; }
      `}</style>
    </main>
  );
}
